"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function TelegramIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.8 4.1 18.5 20c-.2 1-.8 1.2-1.6.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.8 1.8 12.3c-1-.3-1-1 .2-1.5L20.3 3.7c.9-.3 1.7.2 1.5.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/herokriss")) return null;

  return (
    <footer className="bg-[#120b1f] text-white">
      <div className="section-shell py-12">
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:max-w-[1120px] lg:grid-cols-[1.15fr_0.75fr_0.75fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase">HERO LAB</p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
              Премиальная творческая AI-лаборатория для визуальных миров,
              детских проектов и авторских историй.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-white/40">Навигация</p>
            <div className="mt-4 inline-grid grid-flow-col grid-rows-4 gap-x-6 gap-y-3 text-sm text-white/70">
              <Link className="block transition hover:text-white" href="/">
                Главная
              </Link>
              <Link className="block transition hover:text-white" href="/kids">
                Kids
              </Link>
              <Link className="block transition hover:text-white" href="/private">
                Путь героя
              </Link>
              <Link className="block transition hover:text-white" href="/hero-card">
                Вытянуть карту
              </Link>
              <Link className="block transition hover:text-white" href="/pricing">
                Прайс
              </Link>
              <Link className="block transition hover:text-white" href="/journal">
                HERO LAB JOURNAL
              </Link>
              <Link className="block transition hover:text-white" href="/#projects">
                Проекты
              </Link>
              <Link className="block transition hover:text-white" href="/support">
                Поддержать фильм
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-white/40">Ссылки</p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <Link className="block transition hover:text-white" href="/privacy">
                Политика конфиденциальности
              </Link>
              <Link className="block transition hover:text-white" href="/offer">
                Договор оферты
              </Link>
              <a
                className="flex items-center gap-2 transition hover:text-white"
                href="https://t.me/HeroLab_studio"
                target="_blank"
                rel="noreferrer"
                data-track-event="telegram_click"
                data-track-payload={JSON.stringify({
                  placement: "footer_links",
                  target: "https://t.me/HeroLab_studio"
                })}
              >
                <TelegramIcon />
                Telegram
              </a>
              <a className="flex items-center gap-2 transition hover:text-white" href="https://instagram.com/" target="_blank" rel="noreferrer">
                <InstagramIcon />
                Нельзяграм*
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-white/40">Служба заботы</p>
            <p className="mt-4 text-sm leading-6 text-white/70">
              Отвечаем на вопросы:
              <br />
              понедельник–суббота
              <br />
              10:00–20:00 МСК
            </p>
            <a
              className="mt-4 inline-flex text-sm font-semibold text-white transition hover:text-[#b9a7ff]"
              href="https://t.me/HeroLab_studio/64"
              target="_blank"
              rel="noreferrer"
              data-track-event="telegram_click"
              data-track-payload={JSON.stringify({
                placement: "footer_support",
                target: "https://t.me/HeroLab_studio/64"
              })}
            >
              Написать в службу заботы
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs leading-5 text-white/40 md:flex-row md:items-end md:justify-between">
          <p>© 2026 HERO LAB</p>
          <p className="max-w-xl">
            *Компания Meta признана экстремистской организацией на территории РФ.
          </p>
        </div>
      </div>
    </footer>
  );
}
