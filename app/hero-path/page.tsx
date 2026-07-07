import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Личный разбор от Кристины Коробковой",
  description:
    "Индивидуальная работа по вашей истории: навигационная сессия и программа «Карта Героя».",
  alternates: {
    canonical: "https://www.herolab.studio/hero-path"
  },
  openGraph: {
    title: "Личный разбор от Кристины Коробковой",
    description:
      "Трансформация событий одного из циклов жизни, Карта Героя и визуальный портрет.",
    url: "https://www.herolab.studio/hero-path",
    images: [
      {
        url: "/images/kristina-hero-lab.jpg",
        width: 1200,
        height: 1600,
        alt: "Кристина Коробкова"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Личный разбор от Кристины Коробковой",
    description: "Два формата работы: навигационная сессия и программа «Карта Героя».",
    images: ["/images/kristina-hero-lab.jpg"]
  }
};

const results = [
  {
    title: "Увидеть смысл прошлого",
    icon: "compass"
  },
  {
    title: "Трансформировать события",
    icon: "eye"
  },
  {
    title: "Понять свои сценарии",
    icon: "map"
  },
  {
    title: "Создать новую главу жизни",
    icon: "spark"
  }
];

const formats = [
  {
    title: "Навигационная сессия",
    meta: "до 3 часов",
    text:
      "Если вы хотите разобраться с одним важным жизненным вопросом, увидеть ситуацию со стороны и понять следующий шаг.",
    price: "25 000 ₽",
    paymentHref: "https://yookassa.ru/my/i/ak023plWYHzy/l",
    action: "Выбрать сессию",
    featured: false,
    details: [
      "до 3 часов индивидуальной работы онлайн",
      "исследование одного жизненного этапа или события",
      "поиск причинно-следственных связей",
      "визуализация эмоций и внутренних состояний",
      "определение повторяющихся сценариев",
      "первые элементы Карты Героя",
      "рекомендации для следующего этапа"
    ],
    note:
      "Подходит, если вы хотите разобраться в одном важном этапе или ситуации и получить ясность.",
    icon: "navigation"
  },
  {
    title: "Программа «Карта Героя»",
    meta: "полная трансформация цикла",
    text:
      "Полная трансформация одного жизненного цикла. Мы не разбираем отдельную проблему — мы собираем вашу историю в единое целое.",
    price: "69 000 ₽",
    paymentHref: "https://yookassa.ru/my/i/ak02OIah18dd/l",
    action: "Выбрать программу",
    featured: true,
    details: [
      "3 индивидуальные встречи до 3 часов каждая",
      "глубокое исследование жизненного пути",
      "визуализация ключевых эмоций, событий и внутренних конфликтов",
      "создание персональной Карты Героя",
      "авторский визуальный портрет",
      "PDF-карта с выводами и рекомендациями",
      "возможность дополнить программу персональным AI-мультфильмом"
    ],
    note:
      "Для тех, кто готов увидеть всю свою историю как единое целое и создать новую версию себя.",
    icon: "spark"
  }
];

function Icon({ name }: { name: string }) {
  if (name === "eye") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.8 12s3.2-5.4 9.2-5.4 9.2 5.4 9.2 5.4-3.2 5.4-9.2 5.4S2.8 12 2.8 12Z" />
        <circle cx="12" cy="12" r="2.7" />
      </svg>
    );
  }

  if (name === "map") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 3.5v17" />
        <path d="M3.5 12h17" />
        <path d="M6 6c3.7 2.6 8.3 2.6 12 0" />
        <path d="M6 18c3.7-2.6 8.3-2.6 12 0" />
      </svg>
    );
  }

  if (name === "spark") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.8 13.8 9l6.1 3-6.1 3L12 21.2 10.2 15l-6.1-3 6.1-3L12 2.8Z" />
        <path d="M19.5 4.5v4" />
        <path d="M21.5 6.5h-4" />
      </svg>
    );
  }

  if (name === "navigation") {
    return (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 19 19 5l-4.4 14-3.2-6.4L5 19Z" />
      </svg>
    );
  }

  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7 4.7-2.1Z" />
    </svg>
  );
}

export default function HeroPathPage() {
  return (
    <div className="overflow-hidden bg-white text-[#17121f]">
      <section className="relative overflow-hidden bg-[#fbfaff] py-14 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(218,217,252,0.48),transparent_22rem),radial-gradient(circle_at_82%_18%,rgba(185,167,255,0.3),transparent_24rem)]" />
        <div className="pointer-events-none absolute inset-0 animate-cinema-pan opacity-20 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.42)_42%,transparent_66%)]" />
        <div className="section-shell relative z-10">
          <section className="relative grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="relative z-10 animate-fade-up">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-violet text-base font-bold text-white shadow-glow">
                  HL
                </div>
                <div>
                  <p className="text-lg font-bold uppercase tracking-[0.08em]">HERO LAB</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6d6177]">
                    превращаем истории в трансформацию
                  </p>
                </div>
              </div>

              <h1 className="mt-16 max-w-3xl text-5xl font-semibold leading-[1.05] text-[#14101d] sm:text-6xl lg:text-7xl">
                Личный разбор от <span className="text-[#7353b6]">Кристины Коробковой</span>
              </h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-[#62556f] sm:text-lg">
                Индивидуальная работа по вашей истории. Трансформация событий одного
                из циклов жизни. Ваша Карта Героя и визуальный портрет.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {results.map((result) => (
                  <div key={result.title} className="text-center">
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-[#ded8ec] bg-white/54 text-[#7a62b7] shadow-[0_10px_26px_rgba(122,98,183,0.08)]">
                      <Icon name={result.icon} />
                    </div>
                    <p className="mt-3 text-xs font-semibold leading-5 text-[#3f354c]">
                      {result.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[430px] animate-fade-up-delay lg:min-h-[620px]">
              <div className="absolute left-1/2 top-1/2 h-[min(82vw,620px)] w-[min(82vw,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80" />
              <div className="absolute left-1/2 top-1/2 h-[min(70vw,520px)] w-[min(70vw,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70" />
              <div className="absolute left-1/2 top-1/2 h-[min(58vw,430px)] w-[min(58vw,430px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-2xl" />
              <span className="absolute right-[18%] top-[7%] h-3 w-3 rounded-full bg-white shadow-[0_0_22px_rgba(255,255,255,0.95)]" />
              <span className="absolute bottom-[16%] left-[14%] h-2 w-2 rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.95)]" />
              <div className="absolute inset-x-4 bottom-0 top-6 overflow-hidden rounded-b-full rounded-t-[16rem]">
                <Image
                  src="/images/kristina-hero-lab.jpg"
                  alt="Кристина Коробкова"
                  width={1200}
                  height={1600}
                  priority
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </section>

          <section className="relative mt-16">
            <SectionLabel>Форматы работы</SectionLabel>
            <div className="grid gap-6 lg:grid-cols-2">
              {formats.map((format) => (
                <article
                  key={format.title}
                  className={`relative flex min-h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 shadow-[0_18px_58px_rgba(29,18,45,0.04)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(122,98,183,0.12)] sm:p-8 ${
                    format.featured
                      ? "border-[#c8b7ef] bg-white ring-1 ring-[#b9a7ff]/50"
                      : "border-[#e6deee] bg-white"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(145,93,210,0.12),transparent_12rem)]" />
                  <div className="relative flex flex-1 flex-col">
                    <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#e4dcf2] bg-white text-[#7a62b7] shadow-[0_16px_36px_rgba(122,98,183,0.12)]">
                      <Icon name={format.icon} />
                    </div>
                    <div className="mt-6 text-center">
                      <h2 className="text-3xl font-semibold leading-tight text-[#17121f] sm:text-4xl">
                        {format.title}
                      </h2>
                      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
                        {format.meta}
                      </p>
                      <p className="mx-auto mt-6 max-w-md text-base leading-7 text-[#4f455d]">
                        {format.text}
                      </p>
                    </div>

                    <div className="mt-7">
                      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7a62b7]">
                        Что входит
                      </p>
                      <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[#3f354c]">
                        {format.details.map((detail) => (
                          <li key={detail} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#918df6]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-col items-center border-t border-[#ded8ec] pt-6 text-center">
                      <p className="text-5xl font-semibold leading-none text-[#17121f]">
                        {format.price}
                      </p>
                      <a
                        href={format.paymentHref}
                        target="_blank"
                        rel="noreferrer"
                        data-track-event="payment_click"
                        data-track-payload={JSON.stringify({
                          product: format.title,
                          price: format.price,
                          placement: "hero_path_format",
                          target: format.paymentHref
                        })}
                        className={`mt-5 inline-flex w-full max-w-xs justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                          format.featured
                            ? "bg-[#1d122d] text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] hover:bg-[#2b1a43]"
                            : "border border-[#cfc3df] bg-white text-[#1d122d] hover:border-[#7a62b7]"
                        }`}
                      >
                        {format.action}
                      </a>
                      <p className="mt-4 max-w-xs text-sm leading-6 text-[#6d6177]">
                        {format.note}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="relative mt-12">
            <SectionLabel tracking="tracking-[0.24em]">
              В результате работы вы получите
            </SectionLabel>
            <div className="overflow-hidden rounded-[1.75rem] border border-[#e6deee] bg-white p-3 shadow-[0_18px_58px_rgba(29,18,45,0.04)]">
              <Image
                src="/images/hero-map-result.png"
                alt="Пример персональной Карты Героя с жизненными циклами, эмоциями и ресурсами"
                width={2400}
                height={1350}
                sizes="(min-width: 1024px) 68vw, 100vw"
                className="h-auto w-full rounded-[1.35rem]"
              />
            </div>
          </section>

          <section className="mt-6 grid gap-4 rounded-[1.5rem] border border-[#e6deee] bg-white p-5 shadow-[0_18px_58px_rgba(29,18,45,0.04)] md:grid-cols-2">
            <InfoBlock
              icon="spark"
              title="Это не терапия и не коучинг."
              text="Это авторский метод визуальной трансформации, где ваша история становится источником силы, понимания и вдохновения."
            />
            <InfoBlock
              icon="compass"
              title="Полная конфиденциальность."
              text="Без жесткого тайминга. Без шаблонов. С вниманием к вашему личному пути."
            />
          </section>
        </div>
      </section>
    </div>
  );
}

function SectionLabel({
  children,
  tracking = "tracking-[0.5em]"
}: {
  children: ReactNode;
  tracking?: string;
}) {
  return (
    <div className="mb-6 grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="hidden h-px bg-[#d8d0df] sm:block" />
      <p className={`text-center text-sm font-semibold uppercase ${tracking} text-[#7a62b7]`}>
        {children}
      </p>
      <div className="hidden h-px bg-[#d8d0df] sm:block" />
    </div>
  );
}

function InfoBlock({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#ded8ec] bg-white text-[#7a62b7] shadow-[0_10px_26px_rgba(122,98,183,0.08)]">
        <Icon name={icon} />
      </div>
      <div>
        <p className="font-semibold text-[#17121f]">{title}</p>
        <p className="mt-2 text-sm leading-6 text-[#5d5268]">{text}</p>
      </div>
    </div>
  );
}
