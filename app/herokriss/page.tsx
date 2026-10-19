import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Herokriss",
  description: "Секретная страница HERO LAB: выберите свой путь в визуальной AI-лаборатории.",
  alternates: {
    canonical: "https://www.herolab.studio/herokriss"
  },
  robots: {
    index: false,
    follow: false
  }
};

const paths = [
  {
    href: "/hero-card",
    icon: "card",
    title: "Получить подсказку",
    subtitle: "Карта дня",
    text: "Вытяните визуальную карту и получите послание, которое поможет увидеть направление на сегодня."
  },
  {
    href: "/practice",
    icon: "gift",
    title: "Получить подарок",
    subtitle: "Аудиоистория и визуальная практика",
    text: "Метафорическая история, аудиопослание или видеоаффирмация для возвращения к себе."
  },
  {
    href: "/private",
    icon: "compass",
    title: "Увидеть свой путь",
    subtitle: "Карта и Путь Героя",
    text: "Индивидуальные сессии и маршрутные карты для глубокого понимания себя и своей истории."
  },
  {
    href: "/pricing",
    icon: "film",
    title: "Создать AI-историю",
    subtitle: "Анимация на заказ",
    text: "Love Story, поздравления, семейные истории, реклама и проекты для брендов."
  },
  {
    href: "/kids",
    icon: "academy",
    title: "Научиться создавать свои миры",
    subtitle: "Hero Lab Academy",
    text: "Сезонные мастер-классы и программы по AI, storytelling, съёмке и анимации для детей и взрослых."
  }
] as const;

function PathIcon({ name }: { name: "card" | "gift" | "compass" | "film" | "academy" }) {
  const shared = "h-14 w-14 text-[#6a35bd] sm:h-16 sm:w-16";
  const stroke = "currentColor";
  const gold = "#d8c28d";

  if (name === "card") {
    return (
      <svg className={shared} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="20" y="10" width="28" height="44" rx="5" fill="#fbf9ff" stroke={stroke} strokeWidth="2.2" />
        <rect x="16" y="14" width="28" height="44" rx="5" fill="#f4edff" stroke={stroke} strokeWidth="2.2" />
        <path d="m30 25 2.4 5.8 5.8 2.2-5.8 2.3L30 42l-2.4-5.7-5.8-2.3 5.8-2.2L30 25Z" fill={gold} />
        <path d="M22 21h16M22 51h16" stroke={gold} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "gift") {
    return (
      <svg className={shared} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="14" y="27" width="36" height="26" rx="5" fill="#f4edff" stroke={stroke} strokeWidth="2.2" />
        <path d="M32 27v26M14 36h36" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M31 25c-7.2-.8-11.6-3.8-10.2-7.6 1.7-4.6 8.1-.9 11.2 7.6Z" fill="#fbf9ff" stroke={gold} strokeWidth="2.1" />
        <path d="M33 25c7.2-.8 11.6-3.8 10.2-7.6-1.7-4.6-8.1-.9-11.2 7.6Z" fill="#fbf9ff" stroke={gold} strokeWidth="2.1" />
        <path d="M32 33h.1" stroke={gold} strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "film") {
    return (
      <svg className={shared} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="13" y="25" width="40" height="27" rx="6" fill="#f4edff" stroke={stroke} strokeWidth="2.2" />
        <path d="M23 34v10l9-5-9-5Z" fill={gold} stroke={gold} strokeLinejoin="round" />
        <path d="M12 22 49 12l3 10-37 10-3-10Z" fill="#fbf9ff" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="m19 20 7 6M31 17l7 6M43 14l7 6" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "academy") {
    return (
      <svg className={shared} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M9 25 32 14l23 11-23 11L9 25Z" fill="#fbf9ff" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M19 31v11c4.8 5.5 21.2 5.5 26 0V31" fill="#f4edff" />
        <path d="M19 31v11c4.8 5.5 21.2 5.5 26 0V31" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M50 28v15" stroke={gold} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 43c-2.7 2.8-2.7 5.8 0 8.6 2.7-2.8 2.7-5.8 0-8.6Z" fill={gold} />
      </svg>
    );
  }

  return (
    <svg className={shared} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="22" fill="#fbf9ff" stroke={gold} strokeWidth="1.8" />
      <circle cx="32" cy="32" r="14" fill="#f4edff" stroke={stroke} strokeWidth="2.2" />
      <path d="m32 13 5 14 14 5-14 5-5 14-5-14-14-5 14-5 5-14Z" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="m32 24 2.8 5.2L40 32l-5.2 2.8L32 40l-2.8-5.2L24 32l5.2-2.8L32 24Z" fill={gold} />
    </svg>
  );
}

export default function HerokrissPage() {
  return (
    <div className="overflow-hidden bg-[#f8f5ff] font-sans text-[#161226]">
      <section className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_14%,rgba(198,174,255,0.45),transparent_24rem),radial-gradient(circle_at_7%_50%,rgba(255,255,255,0.88),transparent_20rem),linear-gradient(180deg,#fbf9ff_0%,#f4efff_72%,#fbf9ff_100%)]" />

        <div className="section-shell relative z-10 py-5 sm:py-10 lg:py-12">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 sm:gap-4" aria-label="HERO LAB">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--hl-accent)] text-base font-bold text-white shadow-[0_18px_38px_rgba(117,104,232,0.24)] sm:h-14 sm:w-14 sm:text-xl">
                HL
              </span>
              <span className="text-xl font-bold tracking-normal text-[#161226] sm:text-2xl">HERO LAB</span>
            </Link>
          </div>

          <div className="grid gap-5 pt-7 sm:gap-8 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:pt-16">
            <div className="animate-fade-up">
              <h1 className="max-w-xl text-[2.35rem] font-semibold leading-[0.98] tracking-normal text-[#20163f] sm:text-6xl lg:text-7xl">
                HERO LAB —
                <span className="block">место, где</span>
                <span className="block">рождаются герои.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-[#211a33] sm:mt-8 sm:text-xl sm:leading-8">
                AI-лаборатория визуальных историй для взрослых и детей. Путь Героя, который помогает понять себя,
                прожить эмоции и создать свою историю.
              </p>

              <div className="my-5 flex max-w-sm items-center gap-4 text-[#6a35bd] sm:my-8">
                <span className="h-px flex-1 bg-[#d8c28d]" />
                <span className="text-xl">✦</span>
                <span className="h-px flex-1 bg-[#d8c28d]" />
              </div>

              <p className="max-w-lg text-sm leading-6 text-[#2d2740] sm:text-base sm:leading-7">
                <strong>Кристина Коробкова</strong> — режиссёр визуальных историй и автор метода Hero Lab.
              </p>
            </div>

            <div className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center animate-fade-up-delay sm:max-w-[560px]">
              <div className="absolute inset-[4%] rounded-full border border-[#d8c28d]/80" />
              <div className="absolute inset-[9%] rounded-full bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.92),rgba(218,217,252,0.52)_62%,rgba(244,237,255,0.18)_100%)] shadow-[0_26px_70px_rgba(117,104,232,0.18)]" />
              <div className="relative h-[78%] w-[78%] overflow-hidden rounded-full border border-white/80 bg-[#efe9ff] shadow-[0_24px_52px_rgba(72,45,124,0.2)]">
                <Image
                  src="/images/kristina-portrait-main-2.webp"
                  alt="Кристина Коробкова"
                  width={590}
                  height={821}
                  priority
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <span className="kids-spark absolute right-[18%] top-[20%] text-[#d8c28d]">✦</span>
              <span className="kids-spark absolute bottom-[18%] left-[18%] text-[#d8c28d] [animation-delay:550ms]">✦</span>
            </div>
          </div>

          <section className="relative z-10 mx-auto mt-7 max-w-6xl sm:mt-12 lg:mt-14" aria-labelledby="herokriss-paths">
            <h2
              id="herokriss-paths"
              className="text-center text-lg font-semibold uppercase tracking-normal text-[#5d32ac] sm:text-2xl"
            >
              ✦ Выберите свой путь ✦
            </h2>

            <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-4">
              {paths.map((item, index) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group grid min-h-[104px] grid-cols-[58px_1fr_34px] items-center gap-3 rounded-[20px] border border-[#e8ddf8] bg-white/88 px-3 py-3 shadow-[0_12px_30px_rgba(70,42,112,0.07)] transition duration-200 hover:-translate-y-0.5 hover:border-[#cdbcf2] hover:shadow-[0_20px_52px_rgba(70,42,112,0.12)] sm:min-h-[138px] sm:grid-cols-[130px_48px_1fr_74px] sm:gap-5 sm:rounded-[28px] sm:px-6 sm:py-4"
                >
                  <div className="relative grid h-14 w-14 place-items-center overflow-hidden rounded-2xl border border-[#eadfff] bg-[radial-gradient(circle_at_35%_28%,#ffffff,#f4edff_70%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.62)] sm:h-24 sm:w-24 sm:rounded-[22px]">
                    <PathIcon name={item.icon} />
                  </div>

                  <div className="hidden text-4xl font-semibold text-[#6a35bd] sm:block">{index + 1}.</div>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3 sm:block">
                      <span className="text-lg font-semibold text-[#6a35bd] sm:hidden">{index + 1}.</span>
                      <h3 className="text-base font-semibold leading-tight text-[#161226] sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs font-semibold leading-4 text-[#5d32ac] sm:mt-2 sm:text-lg sm:leading-5">{item.subtitle}</p>
                    <p className="mt-1 max-w-2xl text-xs leading-5 text-[#1f1a2f] sm:text-lg sm:leading-7">{item.text}</p>
                  </div>

                  <span
                    className="grid h-8 w-8 place-items-center rounded-full bg-[#f1e9ff] text-2xl font-semibold text-[#6a35bd] transition group-hover:bg-[var(--hl-accent)] group-hover:text-white sm:h-16 sm:w-16 sm:text-3xl"
                    aria-hidden="true"
                  >
                    ›
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mx-auto mt-4 max-w-6xl overflow-hidden rounded-[24px] border border-[#d9c6f7] bg-[#21123b] px-5 py-6 text-white shadow-[0_20px_46px_rgba(70,42,112,0.18)] sm:mt-6 sm:rounded-[30px] sm:px-9 sm:py-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d8c28d]">Авторский проект HERO LAB</p>
                <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-4xl">Поддержите фильм «The Immigrant&apos;s Dream»</h2>
                <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
                  История о людях, а не о суждениях. Ваш вклад помогает пройти первый этап производства и рассказать её бережно, честно и красиво.
                </p>
              </div>
              <Link
                href="/support"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#f4edff] px-6 py-3.5 text-sm font-semibold text-[#432274] transition hover:bg-white sm:px-7"
              >
                Поддержать проект →
              </Link>
            </div>
          </section>

          <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-3 rounded-[20px] bg-[#eadfff] px-3 py-3 shadow-[0_16px_36px_rgba(70,42,112,0.08)] sm:mt-5 sm:gap-4 sm:rounded-[26px] sm:px-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[var(--hl-accent)] text-base font-bold text-white sm:h-12 sm:w-12 sm:text-lg">
                HL
              </span>
              <div>
                <p className="text-base font-bold leading-tight text-[#161226] sm:text-lg">HERO LAB</p>
                <p className="text-xs leading-4 text-[#352b4d] sm:text-sm sm:leading-5">Место, где рождаются герои</p>
              </div>
            </div>
            <a
              href="https://www.herolab.studio"
              className="hidden rounded-full bg-white/72 px-5 py-3 text-sm font-semibold text-[#5d32ac] shadow-[inset_0_0_0_1px_rgba(117,104,232,0.1)] sm:inline-flex"
              target="_blank"
              rel="noreferrer"
            >
              herolab.studio ✦
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
