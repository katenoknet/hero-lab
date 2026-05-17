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
};

const requiredTelegramEnv = ["TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID"] as const;

function cleanEnvValue(value: string | undefined, key: string) {
  return value?.trim().replace(/^["']|["']$/g, "").replace(new RegExp(`^${key}\\s*=\\s*`), "");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function valueOrDash(value?: string) {
  return value?.trim() ? escapeHtml(value.trim()) : "—";
}

function createTelegramMessage(data: KidsSignupPayload) {
  if (data.inquiryType) {
    return [
      "🎬 <b>Новая заявка HERO LAB</b>",
      "",
      `<b>Формат:</b> ${valueOrDash(data.productTitle)}`,
      `<b>Имя:</b> ${valueOrDash(data.name)}`,
      `<b>Telegram:</b> ${valueOrDash(data.telegram)}`,
      `<b>Запрос:</b> ${valueOrDash(data.topic)}`
    ].join("\n");
  }

  return [
    "📝 <b>Новая заявка HERO LAB KIDS</b>",
    "",
    `<b>Имя родителя:</b> ${valueOrDash(data.parentName)}`,
    `<b>Телефон:</b> ${valueOrDash(data.phone)}`,
    `<b>Telegram / WhatsApp:</b> ${valueOrDash(data.messenger)}`,
    `<b>Имя ребенка:</b> ${valueOrDash(data.childName)}`,
    `<b>Возраст ребенка:</b> ${valueOrDash(data.childAge)}`,
    `<b>Формат участия:</b> ${valueOrDash(data.format)}`,
    `<b>Комментарий:</b> ${valueOrDash(data.comment)}`
  ].join("\n");
}

export async function POST(request: Request) {
  const data = (await request.json()) as KidsSignupPayload;
  const telegramBotToken = cleanEnvValue(process.env.TELEGRAM_BOT_TOKEN, "TELEGRAM_BOT_TOKEN");
  const telegramChatId = cleanEnvValue(process.env.TELEGRAM_CHAT_ID, "TELEGRAM_CHAT_ID");
  const missingEnv = requiredTelegramEnv.filter((key) => !cleanEnvValue(process.env[key], key));

  if (missingEnv.length > 0) {
    console.warn("Kids signup was not sent. Telegram is not configured.", {
      missingEnv
    });

    return NextResponse.json(
      {
        ok: false,
        error: "Telegram integration is not configured. Submission was not sent.",
        missingEnv
      },
      { status: 501 }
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
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Telegram signup delivery failed.", errorText);

    return NextResponse.json(
      {
        ok: false,
        error: "Telegram delivery failed. Submission was not sent."
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
