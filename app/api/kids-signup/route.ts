import { headers } from "next/headers";
import { NextResponse } from "next/server";

type KidsSignupPayload = {
  inquiryType?: string;
  productTitle?: string;
  name?: string;
  telegram?: string;
  topic?: string;
  parentName?: string;
  phone?: string;
  messenger?: string;
  childName?: string;
  childAge?: string;
  format?: string;
  comment?: string;
  website?: string;
  company?: string;
};

type SanitizedPayload = Record<keyof KidsSignupPayload, string>;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const rateLimitWindowMs = 10 * 60 * 1000;
const rateLimitMaxRequests = 5;

const maxLengths: Record<keyof KidsSignupPayload, number> = {
  inquiryType: 24,
  productTitle: 80,
  name: 80,
  telegram: 80,
  topic: 800,
  parentName: 80,
  phone: 40,
  messenger: 80,
  childName: 80,
  childAge: 3,
  format: 40,
  comment: 800,
  website: 120,
  company: 120
};

const allowedInquiryTypes = new Set(["session", "film"]);
const allowedFormats = new Set(["Open Day", "Intensive", "Guest Day"]);

function cleanEnvValue(value: string | undefined, key: string) {
  return value?.trim().replace(/^["']|["']$/g, "").replace(new RegExp(`^${key}\\s*=\\s*`), "");
}

function sanitizeString(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function sanitizePayload(payload: unknown): SanitizedPayload {
  const source = typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};

  return Object.fromEntries(
    (Object.keys(maxLengths) as Array<keyof KidsSignupPayload>).map((key) => [
      key,
      sanitizeString(source[key], maxLengths[key])
    ])
  ) as SanitizedPayload;
}

function hasHoneypot(data: SanitizedPayload) {
  return Boolean(data.website || data.company);
}

function valueOrDash(value?: string) {
  return value?.trim() ? value.trim() : "-";
}

function getClientIp(headerList: Headers) {
  const forwardedFor = headerList.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || headerList.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const current = rateLimitStore.get(ip);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + rateLimitWindowMs
    });
    return false;
  }

  if (current.count >= rateLimitMaxRequests) {
    return true;
  }

  current.count += 1;
  return false;
}

function validatePayload(data: SanitizedPayload) {
  const errors: string[] = [];

  if (data.inquiryType) {
    if (!allowedInquiryTypes.has(data.inquiryType)) {
      errors.push("invalid_inquiry_type");
    }

    if (!data.name) {
      errors.push("name_required");
    }

    if (!data.telegram) {
      errors.push("telegram_required");
    }

    if (!data.topic) {
      errors.push("topic_required");
    }

    return errors;
  }

  if (!data.parentName) {
    errors.push("parent_name_required");
  }

  if (!data.phone) {
    errors.push("phone_required");
  }

  if (!data.childName) {
    errors.push("child_name_required");
  }

  if (!data.childAge || !/^\d{1,3}$/.test(data.childAge)) {
    errors.push("child_age_invalid");
  }

  if (!allowedFormats.has(data.format)) {
    errors.push("format_invalid");
  }

  return errors;
}

function createTelegramMessage(data: SanitizedPayload) {
  if (data.inquiryType) {
    return [
      "Новая заявка HERO LAB",
      "",
      `Формат: ${valueOrDash(data.productTitle)}`,
      `Имя: ${valueOrDash(data.name)}`,
      `Telegram: ${valueOrDash(data.telegram)}`,
      `Запрос: ${valueOrDash(data.topic)}`
    ].join("\n");
  }

  return [
    "Новая заявка HERO LAB KIDS",
    "",
    `Имя родителя: ${valueOrDash(data.parentName)}`,
    `Телефон: ${valueOrDash(data.phone)}`,
    `Telegram / WhatsApp: ${valueOrDash(data.messenger)}`,
    `Имя ребенка: ${valueOrDash(data.childName)}`,
    `Возраст ребенка: ${valueOrDash(data.childAge)}`,
    `Формат участия: ${valueOrDash(data.format)}`,
    `Комментарий: ${valueOrDash(data.comment)}`
  ].join("\n");
}

export async function POST(request: Request) {
  let rawPayload: unknown;

  try {
    rawPayload = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request."
      },
      { status: 400 }
    );
  }

  const data = sanitizePayload(rawPayload);

  if (hasHoneypot(data)) {
    return NextResponse.json({ ok: true });
  }

  const headerList = await headers();
  const clientIp = getClientIp(headerList);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many requests. Please try again later."
      },
      { status: 429 }
    );
  }

  const validationErrors = validatePayload(data);
  if (validationErrors.length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid submission."
      },
      { status: 400 }
    );
  }

  const telegramBotToken = cleanEnvValue(process.env.TELEGRAM_BOT_TOKEN, "TELEGRAM_BOT_TOKEN");
  const telegramChatId = cleanEnvValue(process.env.TELEGRAM_CHAT_ID, "TELEGRAM_CHAT_ID");

  if (!telegramBotToken || !telegramChatId) {
    console.warn("Kids signup was not sent. Telegram is not configured.");

    return NextResponse.json(
      {
        ok: false,
        error: "Submission service is temporarily unavailable."
      },
      { status: 503 }
    );
  }

  const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: telegramChatId,
      text: createTelegramMessage(data),
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Telegram signup delivery failed.", errorText);

    return NextResponse.json(
      {
        ok: false,
        error: "Submission service is temporarily unavailable."
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
