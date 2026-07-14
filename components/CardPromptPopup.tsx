"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const promptStorageKey = "hero-lab-card-prompt-closed";

export function CardPromptPopup() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/hero-card")) return;
    if (window.sessionStorage.getItem(promptStorageKey) === "true") return;

    const timer = window.setTimeout(() => setIsVisible(true), 4200);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  function closePrompt() {
    window.sessionStorage.setItem(promptStorageKey, "true");
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <aside
      className="fixed bottom-5 left-4 right-4 z-[80] mx-auto max-w-sm rounded-[1.4rem] border border-white/16 bg-[#171020]/94 p-5 text-white shadow-[0_24px_90px_rgba(10,6,20,0.38)] ring-1 ring-[#d8c28d]/18 backdrop-blur-xl sm:left-auto sm:right-6 sm:mx-0"
      aria-label="Предложение вытянуть карту"
    >
      <button
        type="button"
        className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/8 text-lg leading-none text-white/68 transition hover:bg-white/14 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#d8c28d]"
        aria-label="Закрыть предложение"
        onClick={closePrompt}
      >
        ×
      </button>
      <p className="pr-8 text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c28d]">Карта Героя</p>
      <h2 className="mt-3 text-2xl font-semibold leading-tight">Хочешь вытянуть карту?</h2>
      <p className="mt-3 text-sm leading-6 text-white/68">
        Позволь HERO LAB подсветить образ, вопрос и следующий честный шаг твоего Героя.
      </p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/hero-card"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-[#1d122d] transition hover:-translate-y-0.5 hover:bg-[#f3efff] focus:outline-none focus:ring-2 focus:ring-[#d8c28d]"
          onClick={closePrompt}
        >
          Вытянуть карту
        </Link>
        <button
          type="button"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/14 px-5 py-3 text-sm font-semibold text-white/72 transition hover:-translate-y-0.5 hover:border-white/26 hover:text-white focus:outline-none focus:ring-2 focus:ring-[#d8c28d]"
          onClick={closePrompt}
        >
          Позже
        </button>
      </div>
    </aside>
  );
}
