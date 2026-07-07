"use client";

import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const formatOptions = ["Open Day", "Intensive", "Guest Day"];

export function KidsSignupForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/kids-signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      form.reset();
      setStatus("success");
      trackEvent("form_submit", {
        form_name: "kids_signup",
        format: String(payload.format ?? "")
      });
      return;
    }

    setStatus("error");
  }

  return (
    <form onSubmit={handleSubmit} className="text-[#1d122d]">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Имя родителя" name="parentName" required />
        <Field label="Телефон" name="phone" type="tel" required />
        <Field label="Telegram / WhatsApp" name="messenger" />
        <Field label="Имя ребенка" name="childName" required />
        <Field label="Возраст ребенка" name="childAge" type="number" required />
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[#4e405f]">Формат участия</span>
          <select
            name="format"
            required
            className="h-12 w-full rounded-2xl border border-[#d9cde4] bg-white px-4 text-base outline-none transition focus:border-[#7a62b7]"
          >
            {formatOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block space-y-2">
        <span className="text-sm font-semibold text-[#4e405f]">Комментарий</span>
        <textarea
          name="comment"
          rows={4}
          className="w-full rounded-2xl border border-[#d9cde4] bg-white px-4 py-3 text-base outline-none transition focus:border-[#7a62b7]"
        />
      </label>
      <label className="mt-4 flex items-start gap-3 text-sm leading-6 text-[#62556f]">
        <input
          type="checkbox"
          name="privacyAccepted"
          required
          className="mt-1 h-4 w-4 rounded border-[#d9cde4] text-[#7a62b7]"
        />
        <span>
          Я согласен(на) на обработку персональных данных и принимаю{" "}
          <a href="/privacy" className="font-semibold text-[#1d122d] underline underline-offset-4">
            Политику конфиденциальности
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-5 inline-flex rounded-full bg-[#1d122d] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? "Отправляем..." : "Отправить заявку"}
      </button>
      {status === "success" && (
        <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#1d122d]">
          Спасибо! Заявка отправлена. Мы скоро свяжемся с вами.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#8a2b2b]">
          Не получилось отправить заявку. Попробуйте еще раз.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-[#4e405f]">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 w-full rounded-2xl border border-[#d9cde4] bg-white px-4 text-base outline-none transition focus:border-[#7a62b7]"
      />
    </label>
  );
}
