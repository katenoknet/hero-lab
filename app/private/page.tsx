import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Private — Путь героя",
  description:
    "Личная работа с Кристиной Коробковой: Карта Героя, визуальный портрет и сценарий новой главы.",
  alternates: {
    canonical: "https://www.herolab.studio/private"
  },
  openGraph: {
    title: "Путь героя: личная сессия по вашей истории",
    description:
      "Индивидуальная работа с Кристиной Коробковой, где жизненный этап превращается в Карту Героя и визуальный портрет.",
    url: "https://www.herolab.studio/private",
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
    title: "Путь героя: личная сессия по вашей истории",
    description: "Карта Героя, визуальный портрет и сценарий новой главы.",
    images: ["/images/kristina-hero-lab.jpg"]
  }
};

const heroMarkers = ["Карта Героя", "Визуальный портрет", "Новая глава", "Конфиденциально"];

const audienceCards = [
  {
    title: "Вы проходите переход",
    text: "Старая глава уже завершилась, а новая еще не получила форму."
  },
  {
    title: "Есть повторяющийся сценарий",
    text: "Вы замечаете похожие события, выборы или внутренние конфликты."
  },
  {
    title: "Нужно увидеть историю со стороны",
    text: "Не как проблему, а как путь героя с поворотами, ресурсами и смыслом."
  },
  {
    title: "Хочется собрать новый образ",
    text: "Понять, каким героем вы становитесь в следующей главе."
  }
];

const timelineSteps = [
  {
    title: "Вы выбираете жизненный этап",
    text: "Мы фокусируемся на одном цикле, событии или вопросе."
  },
  {
    title: "Разбираем сюжет",
    text: "Ищем героя, конфликт, повторяющиеся сценарии и ключевые точки."
  },
  {
    title: "Собираем Карту Героя",
    text: "Переводим историю в визуальную структуру, образы и смыслы."
  },
  {
    title: "Находим следующий шаг",
    text: "Формулируем новую главу и рекомендации для дальнейшего движения."
  }
];

const formats = [
  {
    title: "Навигационная сессия",
    badge: "до 3 часов",
    description:
      "Если вы хотите разобраться с одним важным жизненным вопросом, увидеть ситуацию со стороны и понять следующий шаг.",
    image: "/images/private-session-map.jpg",
    imageAlt: "Пример Карты Героя по результату первой сессии",
    features: [
      "до 3 часов индивидуальной работы онлайн",
      "исследование одного жизненного этапа или события",
      "поиск причинно-следственных связей",
      "визуализация эмоций и внутренних состояний",
      "определение повторяющихся сценариев",
      "первые элементы Карты Героя",
      "рекомендации для следующего этапа"
    ],
    price: "25 000 ₽",
    cta: "Выбрать сессию",
    paymentHref: "https://yookassa.ru/my/i/ak023plWYHzy/l",
    featured: false
  },
  {
    title: "Программа «Карта Героя»",
    badge: "глубокая работа",
    label: "Рекомендуем",
    description:
      "Для тех, кто готов увидеть свою историю как единое целое и создать визуальную карту новой версии себя.",
    image: "/images/private-mentorship-map.jpg",
    imageAlt: "Пример маршрутной карты менторства к новой жизни",
    features: [
      "3 индивидуальные встречи до 3 часов каждая",
      "глубокое исследование жизненного пути",
      "визуализация ключевых эмоций, событий и внутренних конфликтов",
      "создание персональной Карты Героя",
      "авторский визуальный портрет",
      "PDF-карта с выводами и рекомендациями",
      "возможность дополнить программу персональным AI-мультфильмом"
    ],
    price: "69 000 ₽",
    cta: "Выбрать программу",
    paymentHref: "https://yookassa.ru/my/i/ak02OIah18dd/l",
    featured: true
  }
];

const deliverables = [
  {
    title: "Карта Героя",
    text: "Визуальная структура вашего этапа: события, ресурсы, конфликты, смыслы и точки перехода."
  },
  {
    title: "Визуальный портрет",
    text: "Образ героя, который отражает вашу новую главу и внутреннюю трансформацию."
  },
  {
    title: "PDF с выводами",
    text: "Собранные наблюдения, рекомендации и опорные формулировки после работы."
  }
];

const trustItems = ["Полная конфиденциальность", "Без жесткого тайминга", "Без шаблонов", "С вниманием к вашему личному пути"];

const faq = [
  {
    q: "Это психологическая консультация?",
    a: "Нет. Это не терапия и не коучинг, а авторская creative-сессия по визуальной работе с личной историей."
  },
  {
    q: "Что нужно подготовить перед сессией?",
    a: "Достаточно выбрать жизненный этап, событие или вопрос, с которым вы хотите поработать. Остальное мы соберем в процессе."
  },
  {
    q: "Можно ли пройти онлайн?",
    a: "Да, работа проходит онлайн."
  },
  {
    q: "Что я получу после программы «Карта Героя»?",
    a: "Персональную Карту Героя, визуальный портрет, PDF с выводами и рекомендациями."
  },
  {
    q: "Кому это не подходит?",
    a: "Если вам нужна психотерапия, медицинская помощь или кризисная поддержка, лучше обратиться к профильному специалисту."
  }
];

function Icon({ name = "spark" }: { name?: "spark" | "map" | "eye" | "compass" | "portrait" }) {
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

  if (name === "eye") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2.8 12s3.2-5.4 9.2-5.4 9.2 5.4 9.2 5.4-3.2 5.4-9.2 5.4S2.8 12 2.8 12Z" />
        <circle cx="12" cy="12" r="2.7" />
      </svg>
    );
  }

  if (name === "compass") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7 4.7-2.1Z" />
      </svg>
    );
  }

  if (name === "portrait") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.5 20.5c.6-3 2.6-5 5.5-5s4.9 2 5.5 5" />
        <circle cx="12" cy="9" r="4" />
        <path d="M19.5 4.5v4" />
        <path d="M21.5 6.5h-4" />
      </svg>
    );
  }

  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.8 13.8 9l6.1 3-6.1 3L12 21.2 10.2 15l-6.1-3 6.1-3L12 2.8Z" />
      <path d="M19.5 4.5v4" />
      <path d="M21.5 6.5h-4" />
    </svg>
  );
}

export default function PrivatePage() {
  return (
    <div className="overflow-hidden bg-white text-[#17121f]">
      <section className="relative overflow-hidden bg-[#fbfaff] py-14 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_10%,rgba(218,217,252,0.58),transparent_24rem),radial-gradient(circle_at_84%_18%,rgba(185,167,255,0.34),transparent_24rem),linear-gradient(180deg,#fbfaff_0%,#ffffff_88%)]" />
        <div className="pointer-events-none absolute inset-0 animate-cinema-pan opacity-20 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.55)_42%,transparent_66%)]" />

        <div className="section-shell relative z-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
              Private / HERO LAB
            </p>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.02] text-[#14101d] sm:text-6xl lg:text-7xl">
              Путь героя: личная сессия по вашей истории
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-[#62556f] sm:text-lg">
              Индивидуальная работа с Кристиной Коробковой, где один важный жизненный этап превращается в Карту Героя, визуальный портрет и сценарий новой главы.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#formats"
                data-track-event="cta_click"
                data-track-payload={JSON.stringify({
                  cta: "Выбрать формат",
                  placement: "private_hero",
                  target: "#formats"
                })}
                className="inline-flex justify-center rounded-full bg-[#1d122d] px-7 py-3 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(122,98,183,0.22)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
              >
                Выбрать формат
              </a>
              <a
                href="#result"
                data-track-event="cta_click"
                data-track-payload={JSON.stringify({
                  cta: "Посмотреть результат",
                  placement: "private_hero",
                  target: "#result"
                })}
                className="inline-flex justify-center rounded-full border border-[#cfc3df] bg-white/72 px-7 py-3 text-sm font-semibold text-[#1d122d] shadow-[0_14px_42px_rgba(29,18,45,0.08)] transition hover:-translate-y-0.5 hover:border-[#7a62b7] hover:bg-white"
              >
                Посмотреть результат
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {heroMarkers.map((marker) => (
                <span key={marker} className="rounded-full border border-[#e3d9f0] bg-white/70 px-4 py-2 text-xs font-semibold text-[#4e405f] shadow-[0_10px_30px_rgba(122,98,183,0.08)] backdrop-blur">
                  {marker}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up-delay">
            <div className="absolute -inset-8 rounded-[3rem] bg-[#b9a7ff]/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/50 p-3 shadow-[0_34px_120px_rgba(122,98,183,0.18)] backdrop-blur-xl">
              <Image
                src="/images/kristina-hero-lab.jpg"
                alt="Кристина Коробкова, автор метода Путь героя"
                width={1200}
                height={1600}
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover object-top"
              />
              <div className="absolute bottom-7 left-7 right-7 rounded-[1.5rem] border border-white/45 bg-white/72 p-5 shadow-[0_20px_70px_rgba(29,18,45,0.16)] backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
                  личная работа
                </p>
                <p className="mt-2 text-xl font-semibold leading-tight text-[#17121f]">
                  история становится картой, образом и следующим шагом
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="кому подходит" title="Для кого этот путь" />
          <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {audienceCards.map((card, index) => (
              <article key={card.title} className="rounded-[1.75rem] border border-[#e6deee] bg-[#fbfaff] p-6 shadow-[0_18px_58px_rgba(29,18,45,0.04)]">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#7a62b7] shadow-[0_12px_34px_rgba(122,98,183,0.1)]">
                  0{index + 1}
                </div>
                <h2 className="mt-6 text-2xl font-semibold leading-tight text-[#17121f]">{card.title}</h2>
                <p className="mt-4 text-sm leading-6 text-[#62556f]">{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaff] py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="процесс" title="Как проходит работа" />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {timelineSteps.map((step, index) => (
              <article key={step.title} className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-[0_18px_58px_rgba(29,18,45,0.04)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#b9a7ff]/18 blur-3xl" />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
                  шаг {index + 1}
                </p>
                <h2 className="mt-5 text-2xl font-semibold leading-tight text-[#17121f]">{step.title}</h2>
                <p className="mt-4 text-sm leading-6 text-[#62556f]">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="formats" className="relative bg-white py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="форматы" title="Форматы работы" text="Выберите глубину: одна навигационная сессия или полная программа с персональной Картой Героя." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-stretch">
            {formats.map((format) => (
              <article
                key={format.title}
                className={`relative flex min-h-[640px] flex-col overflow-hidden rounded-[2rem] border p-7 shadow-[0_22px_70px_rgba(29,18,45,0.06)] transition duration-500 hover:-translate-y-1 sm:p-8 ${
                  format.featured
                    ? "border-[#a995ff] bg-white ring-2 ring-[#b9a7ff]/50 shadow-[0_30px_110px_rgba(122,98,183,0.2)]"
                    : "border-[#e6deee] bg-white"
                }`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_10%,rgba(145,93,210,0.14),transparent_13rem)]" />
                {format.label && (
                  <div className="absolute right-6 top-6 rounded-full bg-[#8f72f2] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_16px_42px_rgba(122,98,183,0.34)]">
                    ✦ {format.label}
                  </div>
                )}
                <div className="relative flex flex-1 flex-col">
                  <p className="w-fit rounded-full bg-[#f4efff] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7a62b7]">
                    {format.badge}
                  </p>
                  <h2 className="mt-7 max-w-xl text-3xl font-semibold leading-tight text-[#17121f] sm:text-4xl">
                    {format.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-[#62556f]">
                    {format.description}
                  </p>

                  <div className="mt-7 overflow-hidden rounded-[1.5rem] border border-[#e6deee] bg-[#fbfaff] p-2 shadow-[0_18px_58px_rgba(29,18,45,0.05)]">
                    <Image
                      src={format.image}
                      alt={format.imageAlt}
                      width={1280}
                      height={853}
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="aspect-[1280/853] w-full rounded-[1.2rem] object-cover"
                    />
                  </div>

                  <ul className="mt-7 space-y-3 text-sm leading-6 text-[#392c50]">
                    {format.features.map((feature) => (
                      <li key={feature} className="flex gap-3">
                        <span className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f4efff] text-[10px] text-[#8f72f2]">✦</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-[#ded8ec] pt-7">
                    <p className="text-[clamp(2.625rem,5vw,4rem)] font-semibold leading-none text-[#17121f]">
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
                        placement: "private_format",
                        target: format.paymentHref
                      })}
                      className={`mt-6 inline-flex w-full justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${
                        format.featured
                          ? "bg-[#1d122d] text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] hover:bg-[#2b1a43]"
                          : "border border-[#cfc3df] bg-white text-[#1d122d] hover:border-[#7a62b7] hover:bg-[#f7f3ff]"
                      }`}
                    >
                      {format.cta}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="result" className="bg-[#fbfaff] py-16 sm:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="результат" title="Что останется у вас после работы" align="left" />
            <div className="mt-8 grid gap-4">
              {deliverables.map((item, index) => (
                <article key={item.title} className="rounded-[1.5rem] border border-[#e6deee] bg-white p-5 shadow-[0_16px_48px_rgba(29,18,45,0.04)]">
                  <div className="flex gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f4efff] text-[#7a62b7]">
                      <Icon name={index === 1 ? "portrait" : index === 2 ? "eye" : "map"} />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-[#17121f]">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-[#62556f]">{item.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-[0_24px_90px_rgba(122,98,183,0.14)]">
            <Image
              src="/images/hero-map-result.jpg"
              alt="Пример персональной Карты Героя с жизненными циклами, эмоциями и ресурсами"
              width={1672}
              height={941}
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="h-auto w-full rounded-[1.5rem]"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#1d122d] p-7 text-white shadow-[0_30px_110px_rgba(29,18,45,0.18)] sm:p-10 lg:grid lg:grid-cols-[0.72fr_1fr] lg:gap-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(185,167,255,0.22),transparent_22rem)]" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#c7b8ff]">важно</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Это не терапия и не коучинг
              </h2>
            </div>
            <div className="relative mt-8 lg:mt-0">
              <p className="text-xl font-semibold leading-8 text-white/92">
                Это авторский метод визуальной трансформации, где ваша история становится источником силы, понимания и вдохновения.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {trustItems.map((item) => (
                  <span key={item} className="rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-semibold text-white/72">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaff] py-16 sm:py-20">
        <div className="section-shell">
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute -inset-6 rounded-[3rem] bg-[#d9c8ff]/45 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-[0_24px_90px_rgba(122,98,183,0.14)]">
              <video
                className="aspect-[53/30] w-full rounded-[1.5rem] object-cover"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Видео о методе Путь героя"
              >
                <source src="/videos/private-method.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Частые вопросы" />
          <div className="mt-9 space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="group rounded-[1.35rem] border border-[#e6deee] bg-[#fbfaff] p-5 shadow-[0_12px_38px_rgba(29,18,45,0.04)]">
                <summary className="cursor-pointer list-none text-lg font-semibold text-[#17121f]">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#7a62b7] transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-base leading-7 text-[#62556f]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaff] py-16 sm:py-20">
        <div className="section-shell">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#e6deee] bg-white p-8 text-center shadow-[0_24px_90px_rgba(122,98,183,0.12)] sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(185,167,255,0.2),transparent_20rem)]" />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight text-[#17121f] sm:text-6xl">
                Готовы увидеть свою историю как путь героя?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#62556f] sm:text-lg">
                Выберите формат работы — и мы начнем с одного важного этапа вашей жизни.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="https://yookassa.ru/my/i/ak023plWYHzy/l"
                  target="_blank"
                  rel="noreferrer"
                  data-track-event="payment_click"
                  data-track-payload={JSON.stringify({
                    product: "Навигационная сессия",
                    price: "25 000 ₽",
                    placement: "private_final_cta",
                    target: "https://yookassa.ru/my/i/ak023plWYHzy/l"
                  })}
                  className="inline-flex justify-center rounded-full border border-[#cfc3df] bg-white px-7 py-3 text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
                >
                  Выбрать сессию
                </a>
                <a
                  href="https://yookassa.ru/my/i/ak02OIah18dd/l"
                  target="_blank"
                  rel="noreferrer"
                  data-track-event="payment_click"
                  data-track-payload={JSON.stringify({
                    product: "Программа «Карта Героя»",
                    price: "69 000 ₽",
                    placement: "private_final_cta",
                    target: "https://yookassa.ru/my/i/ak02OIah18dd/l"
                  })}
                  className="inline-flex justify-center rounded-full bg-[#1d122d] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
                >
                  Выбрать программу
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center"
}: {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold leading-tight text-[#17121f] sm:text-6xl">{title}</h2>
      {text && <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#62556f] sm:text-lg">{text}</p>}
    </div>
  );
}
