import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Поддержать фильм",
  description: "Поддержите создание авторского фильма HERO LAB.",
  alternates: {
    canonical: "https://www.herolab.studio/support"
  },
  openGraph: {
    title: "Поддержать фильм Immigrant’s Dream | HERO LAB",
    description: "Поддержите создание авторского фильма HERO LAB — истории о людях, а не о суждениях.",
    url: "https://www.herolab.studio/support",
    images: [
      {
        url: "/images/author-ai-film-main-2.webp",
        width: 1536,
        height: 1024,
        alt: "Авторский фильм HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Поддержать фильм Immigrant’s Dream | HERO LAB",
    description: "Поддержите создание авторского фильма HERO LAB.",
    images: ["/images/author-ai-film-main-2.webp"]
  }
};

const paymentOptions = [
  {
    flag: "🇷🇺",
    title: "Для России",
    description: "Банковский перевод (Т-Банк)",
    href: "https://t.tb.ru/pm_short/3zYiEZP9QtA",
    action: "Перевести"
  },
  {
    flag: "🇺🇸",
    title: "Для США",
    description: "Zelle · kkorobkova89@gmail.com",
    href: "https://enroll.zellepay.com/qr-codes?data=eyJuYW1lIjoiS1JJU1RJTkEiLCJhY3Rpb24iOiJwYXltZW50IiwidG9rZW4iOiJra29yb2Jrb3ZhODlAZ21haWwuY29tIn0=",
    action: "Перевести"
  }
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SupportPage() {
  return (
    <div className="overflow-hidden bg-[#f8f7fc] text-[#15131e]">
      <section className="relative min-h-[620px] overflow-hidden bg-[#090812] text-white sm:min-h-[680px]">
        <Image
          src="/images/author-ai-film-main-2.webp"
          alt="Авторский фильм HERO LAB"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,8,18,0.94),rgba(9,8,18,0.72)_50%,rgba(9,8,18,0.18))]" />
        <div className="section-shell relative flex min-h-[620px] flex-col justify-between py-10 sm:min-h-[680px] sm:py-14">
          <p className="max-w-[14rem] text-[11px] font-semibold uppercase tracking-[0.28em] text-white/85 sm:text-xs">
            Авторский фильм, основанный на реальной истории
          </p>
          <div className="max-w-2xl pb-8 sm:pb-14">
            <p className="mb-3 text-xl font-medium tracking-[-0.04em] text-[#dad9fc] sm:text-2xl">The</p>
            <h1 className="font-display text-[clamp(3.4rem,9vw,7.4rem)] font-semibold leading-[0.78] tracking-[-0.07em] text-white">
              Immigrant’s<br />Dream
            </h1>
            <p className="mt-9 max-w-sm text-lg font-medium leading-tight text-white/75 sm:text-xl">
              Same dreams. Different countries. One story.
            </p>
          </div>
        </div>
      </section>

      <section className="relative -mt-7 rounded-t-[2.5rem] bg-[#f8f7fc] sm:-mt-10 sm:rounded-t-[3.5rem]">
        <div className="section-shell py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-3xl text-[#7568e8]">✦</p>
            <h2 className="mt-2 font-display text-[clamp(2.7rem,6vw,5rem)] font-semibold leading-none tracking-[-0.055em] text-[#15131e]">
              Поддержите фильм
            </h2>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.27em] text-[#7568e8] sm:text-sm">
              История о людях, а не о суждениях
            </p>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-[#706c7d] sm:text-lg">
              Ваш вклад помогает пройти первый этап производства и рассказать эту историю бережно, честно и красиво.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <div className="flex items-center justify-between gap-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#706c7d]">
              <span>Цель первого этапа</span>
              <span className="text-3xl font-semibold normal-case tracking-normal text-[#7568e8] sm:text-4xl">$3,500</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#dad9fc]" aria-label="Прогресс сбора">
              <div className="h-full w-[54%] rounded-full bg-[linear-gradient(90deg,#7568e8,#9580ff)]" />
            </div>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            {paymentOptions.map((option) => (
              <article key={option.title} className="rounded-3xl border border-[#e8e8e8] bg-white p-6 shadow-[0_18px_58px_rgba(29,18,45,0.05)] sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#efedff] text-3xl shadow-inner">{option.flag}</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#15131e]">{option.title}</p>
                    <p className="mt-1 text-sm leading-5 text-[#706c7d]">{option.description}</p>
                  </div>
                </div>
                <a href={option.href} target={option.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#7568e8] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-[#5e52ce]">
                  {option.action} <ArrowIcon />
                </a>
              </article>
            ))}
          </div>

          <article className="mx-auto mt-5 flex max-w-4xl flex-col gap-5 rounded-3xl border border-[#dad9fc] bg-[#efedff] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2" aria-label="Bitcoin, Ethereum и USDT">
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#efedff] bg-[#f7931a] text-xl font-bold text-white">₿</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#efedff] bg-[#627eea] text-base text-white">◆</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#efedff] bg-[#26a17b] text-lg font-bold text-white">₮</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#15131e]">Для любых стран</p>
                <p className="mt-1 text-sm text-[#706c7d]">Криптовалюта / Crypto</p>
              </div>
            </div>
            <a href="mailto:kkorobkova89@gmail.com?subject=Поддержка%20фильма%20криптовалютой" className="inline-flex items-center justify-center gap-3 rounded-full border border-[#b9a7ff] bg-white px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5e52ce] transition hover:bg-[#f8f7fc]">
              Получить реквизиты <ArrowIcon />
            </a>
          </article>

          <div className="mx-auto mt-14 max-w-4xl border-t border-[#dad9fc] pt-10 text-center">
            <div className="text-4xl text-[#7568e8]" aria-hidden="true">✦</div>
            <h2 className="mt-3 text-sm font-bold uppercase tracking-[0.22em] text-[#15131e]">Моя благодарность вам</h2>
            <p className="mt-3 text-[#706c7d]">Каждый, кто поддержит фильм, получит:</p>
            <div className="mt-8 grid gap-7 text-left sm:grid-cols-2">
              <div className="rounded-3xl border border-[#e8e8e8] bg-white p-6">
                <p className="text-2xl text-[#7568e8]">✦</p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.13em]">Визуальную практику «Путь героя»</p>
                <p className="mt-2 text-sm leading-6 text-[#706c7d]">От HERO LAB Studio — как знак поддержки вашего собственного пути.</p>
              </div>
              <div className="rounded-3xl border border-[#e8e8e8] bg-white p-6">
                <p className="text-2xl text-[#7568e8]">▰</p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.13em]">Ваше имя в титрах фильма</p>
                <p className="mt-2 text-sm leading-6 text-[#706c7d]">С вашего согласия мы добавим его в список людей, которые помогли истории случиться.</p>
              </div>
            </div>
            <a
              href="/practice"
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-[#7568e8] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_14px_36px_rgba(117,104,232,0.24)] transition hover:-translate-y-0.5 hover:bg-[#5e52ce]"
            >
              Забрать подарок <ArrowIcon />
            </a>
            <p className="mt-12 text-2xl font-medium tracking-[-0.04em] text-[#7568e8] sm:text-3xl">Давайте создадим это кино вместе ✦</p>
          </div>
        </div>
      </section>
    </div>
  );
}
