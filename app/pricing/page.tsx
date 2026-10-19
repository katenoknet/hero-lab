import type { Metadata } from "next";

type PricingVisualType = "start" | "kids" | "session";

export const metadata: Metadata = {
  title: "Прайс",
  description:
    "Прайс HERO LAB AI Studio: видео по готовому ТЗ, индивидуальная работа и пакет из 5 серий.",
  alternates: {
    canonical: "https://www.herolab.studio/pricing"
  },
  openGraph: {
    title: "Прайс HERO LAB AI Studio",
    description:
      "Форматы создания AI-видео: видео по готовому ТЗ, индивидуальная работа и пакет из 5 серий.",
    url: "https://www.herolab.studio/pricing",
    images: [
      {
        url: "/images/author-ai-film-main-2.webp",
        width: 1536,
        height: 1024,
        alt: "Авторский AI-фильм HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/author-ai-film-main-2.webp"]
  }
};

const pricingPlans: {
  title: string;
  description: string;
  price: string;
  note: string;
  icon: string;
  visual: PricingVisualType;
  paymentHref: string;
  features: string[];
  cta: string;
  badge?: string;
  highlighted?: boolean;
}[] = [
  {
    title: "AI-видео по вашему ТЗ",
    description: "Для тех, у кого уже есть идея, сценарий или структура ролика.",
    price: "10 000 ₽",
    note: "до 1 минуты",
    icon: "🎬",
    visual: "start",
    paymentHref: "https://yookassa.ru/my/i/ak03dR7Wc_ef/l",
    cta: "Заказать видео",
    features: [
      "готовая идея / сценарий / структура",
      "ваши фото, референсы или текст",
      "AI-анимация и монтаж",
      "1–2 раунда правок",
      "без созвона и глубокого разбора истории"
    ]
  },
  {
    title: "Персональный AI-фильм",
    description: "Лучший выбор, если у вас есть история, но нужно собрать ее в героя, сценарий и визуальный мир.",
    price: "28 000 ₽",
    note: "до 1 минуты",
    icon: "♙",
    visual: "kids",
    badge: "Рекомендуем",
    highlighted: true,
    paymentHref: "https://yookassa.ru/my/i/ak03ZlFwTPFP/l",
    cta: "Выбрать этот формат",
    features: [
      "созвон 1,5 часа для разбора истории",
      "поиск героя, конфликта и ключевой сцены",
      "сценарий и структура под вас",
      "раскадровка будущего ролика",
      "путь героя / маршрутная карта",
      "AI-анимация и монтаж",
      "2–3 раунда правок"
    ]
  },
  {
    title: "Серия из 5 AI-видео",
    description: "Для тех, кто хочет собрать единую визуальную историю из нескольких роликов.",
    price: "120 000 ₽",
    note: "5 серий до 1 минуты",
    icon: "♕",
    visual: "session",
    paymentHref: "https://yookassa.ru/my/i/ak03Vh1yWZ1O/l",
    cta: "Обсудить серию",
    features: [
      "персональная работа под вашу историю",
      "единый путь героя для всей серии",
      "сценарии и раскадровки для 5 роликов",
      "AI-анимация и монтаж",
      "выгоднее, чем заказывать по одной серии"
    ]
  }
];

function PriceCard({
  title,
  description,
  price,
  note,
  icon,
  visual,
  features,
  cta,
  badge,
  highlighted,
  paymentHref,
  animationClass = "animate-fade-up"
}: {
  title: string;
  description: string;
  price: string;
  note: string;
  icon: string;
  visual: PricingVisualType;
  features: string[];
  cta: string;
  badge?: string;
  highlighted?: boolean;
  paymentHref?: string;
  animationClass?: string;
}) {
  return (
    <article
      className={`group relative flex min-h-[560px] flex-col overflow-hidden rounded-[2rem] border px-7 py-8 text-[#1d122d] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_34px_110px_rgba(83,57,150,0.16)] sm:px-8 ${animationClass} ${
        highlighted
          ? "border-[#a995ff] bg-white shadow-[0_30px_110px_rgba(122,98,183,0.24)] ring-2 ring-[#b9a7ff]/55 lg:-translate-y-4"
          : "border-[#e6deee] bg-white shadow-[0_18px_58px_rgba(29,18,45,0.04)]"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_8%,rgba(145,93,210,0.13),transparent_11rem)]" />
      <div className="pointer-events-none absolute -right-20 -top-16 h-48 w-48 rounded-full bg-white/60 blur-3xl transition duration-700 group-hover:scale-125" />
      <div className="pointer-events-none absolute -bottom-24 left-8 h-48 w-48 rounded-full bg-[#b9a7ff]/20 blur-3xl transition duration-700 group-hover:bg-[#b9a7ff]/35" />
      {highlighted && (
        <div className="pointer-events-none absolute -inset-1 rounded-[2rem] bg-[linear-gradient(145deg,rgba(185,167,255,0.36),transparent_35%,rgba(255,255,255,0.5))] opacity-70" />
      )}
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.62)_45%,transparent_72%)] opacity-0 transition duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:opacity-100" />
      {badge && (
        <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full bg-[#8f72f2] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(122,98,183,0.36)]">
          ✦ {badge}
        </div>
      )}

      <div className={`relative z-10 flex flex-1 flex-col ${badge ? "pt-9" : ""}`}>
        <div className="flex items-start justify-between gap-5">
          <div>
            <h2 className="max-w-[18rem] text-[1.7rem] font-semibold leading-[1.05] text-[#14101d] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#62556f]">
              {description}
            </p>
          </div>
          <PricingVisual visual={visual} icon={icon} />
        </div>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-[#ded8ec] pt-6">
          <div>
            <p className="text-[clamp(2.625rem,5vw,4rem)] font-semibold leading-none tracking-normal text-[#17121f]">
              {price}
            </p>
            <p className="mt-3 inline-flex rounded-full bg-[#f4efff] px-4 py-1.5 text-sm font-semibold text-[#7a62b7]">
              {note}
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-2.5 text-sm leading-[1.6] text-[#392c50]">
          {features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#f4efff] text-[10px] text-[#8f72f2]">✦</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-7">
          {paymentHref ? (
            <a
              href={paymentHref}
              target="_blank"
              rel="noreferrer"
              data-track-event="payment_click"
              data-track-payload={JSON.stringify({
                product: title,
                price,
                placement: "pricing_card",
                target: paymentHref
              })}
              className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold shadow-[0_14px_36px_rgba(29,18,45,0.12)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                highlighted
                  ? "bg-[#1d122d] text-white hover:bg-[#2b1a43]"
                  : "border border-[#cfc3df] bg-white/82 text-[#1d122d] hover:border-[#7a62b7] hover:bg-[#f7f3ff]"
              }`}
            >
              {cta}
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-[#1d122d]/85 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_52px_rgba(29,18,45,0.14)]"
            >
              {cta}
            </button>
          )}
          {!paymentHref && (
            <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.12em] text-[#7a62b7]/70">
              ссылка скоро
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function PricingVisual({
  visual,
  icon
}: {
  visual: PricingVisualType;
  icon: string;
}) {
  if (visual === "kids") {
    return (
      <div className="relative h-24 w-24 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-2 group-hover:scale-105">
        <div className="absolute inset-3 rounded-[2rem] bg-[radial-gradient(circle_at_35%_24%,rgba(255,255,255,.95),transparent_2.6rem),linear-gradient(135deg,#fff5bd,#f7a8d9_54%,#8ce9c3)] shadow-[0_20px_60px_rgba(214,64,159,0.22)]" />
        <span className="kids-spark absolute left-1 top-7 grid h-7 w-7 place-items-center rounded-full border border-white/60 bg-white/65 text-sm shadow-[0_10px_28px_rgba(214,64,159,0.12)] backdrop-blur">✦</span>
        <span className="kids-float absolute right-0 top-0 grid h-9 w-9 place-items-center rounded-2xl border border-white/70 bg-white/70 text-base shadow-[0_12px_36px_rgba(122,98,183,0.16)] backdrop-blur">✨</span>
        <span className="kids-drift absolute bottom-3 left-5 grid h-10 w-10 place-items-center rounded-[1.1rem] border border-white/70 bg-white/65 text-lg shadow-[0_12px_36px_rgba(51,199,88,0.14)] backdrop-blur">{icon}</span>
      </div>
    );
  }

  if (visual === "session") {
    return (
      <div className="relative h-24 w-24 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-2 group-hover:scale-105">
        <div className="absolute inset-x-3 bottom-0 top-3 rounded-[1.35rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.04)),radial-gradient(circle_at_50%_28%,rgba(199,184,255,.48),transparent_2.8rem)] shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur" />
        <div className="kids-float absolute left-1/2 top-7 h-11 w-9 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#f4eefc,#6e5c8d_65%,#171120)] opacity-90 shadow-[0_0_34px_rgba(199,184,255,0.34)]" />
        <div className="absolute bottom-5 left-1/2 h-9 w-[4.5rem] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,#352742,#100b18)]" />
        <span className="kids-drift absolute right-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-sm text-white shadow-[0_0_28px_rgba(199,184,255,.26)] backdrop-blur">{icon}</span>
        <span className="kids-spark absolute bottom-3 left-2 h-px w-20 rotate-[-18deg] bg-white/30" />
      </div>
    );
  }

  return (
    <div className="relative h-24 w-24 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-2 group-hover:scale-105">
      <div className="absolute inset-2 rounded-[1.65rem] border border-white/70 bg-white/55 shadow-[0_20px_58px_rgba(83,57,150,0.14)] backdrop-blur-xl" />
      <div className="kids-float absolute left-0 top-7 h-14 w-[4.5rem] -rotate-6 rounded-[1.1rem] bg-[linear-gradient(135deg,#171120,#6f5aa8_56%,#d9f3ff)] shadow-[0_16px_45px_rgba(83,57,150,0.22)]">
        <div className="m-2 aspect-video rounded-lg border border-white/20 bg-white/12" />
      </div>
      <span className="kids-drift absolute right-2 top-0 grid h-9 w-9 place-items-center rounded-2xl border border-white/70 bg-white/70 text-base shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">🧠</span>
      <span className="kids-spark absolute bottom-6 right-0 grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/70 text-sm shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">{icon}</span>
      <span className="kids-float-slow absolute bottom-0 left-7 grid h-8 w-8 place-items-center rounded-2xl border border-white/70 bg-white/65 text-sm shadow-[0_14px_36px_rgba(83,57,150,0.12)] backdrop-blur">✨</span>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="overflow-hidden bg-white text-[#14101d]">
      <section className="relative overflow-hidden bg-[#fbfaff] py-14 sm:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(218,217,252,0.48),transparent_22rem),radial-gradient(circle_at_82%_18%,rgba(185,167,255,0.3),transparent_24rem)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-20 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.42)_42%,transparent_66%)]" />

        <div className="section-shell relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
              HERO LAB AI Studio
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#14101d] sm:text-6xl">
              Выберите формат AI-видео
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#62556f] sm:text-lg">
              От ролика по готовому ТЗ до персонального AI-фильма по вашей истории.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3 lg:items-stretch xl:gap-8">
            {pricingPlans.map((plan, index) => (
              <PriceCard
                key={plan.title}
                animationClass={["animate-fade-up", "animate-fade-up-delay", "animate-fade-up-delay-2"][index]}
                {...plan}
              />
            ))}
          </div>

          <div className="animate-fade-up-delay-2 mx-auto mt-12 max-w-4xl rounded-[1.75rem] border border-[#e6deee] bg-white px-6 py-7 text-[#392c50] shadow-[0_18px_58px_rgba(29,18,45,0.04)] sm:px-10">
            <div className="mx-auto -mt-12 grid h-14 w-14 place-items-center rounded-full border border-[#ded8ec] bg-white text-2xl shadow-[0_18px_52px_rgba(122,98,183,0.14)]">
              💜
            </div>
            <div className="mt-2 grid gap-5 text-base leading-7 sm:grid-cols-[auto_1fr] sm:items-start">
              <span className="text-2xl text-[#8f72f2]">✦</span>
              <p>
                Если у вас уже есть готовая идея — выбирайте формат по ТЗ.
              </p>
              <span className="text-2xl text-[#8f72f2]">♡</span>
              <p>
                Если хотите глубже раскрыть свою историю — выбирайте индивидуальный формат или пакет серий.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://t.me/HeroLab_studio/64"
              target="_blank"
              rel="noreferrer"
              data-track-event="telegram_click"
              data-track-payload={JSON.stringify({
                placement: "pricing_discuss",
                target: "https://t.me/HeroLab_studio/64"
              })}
              className="inline-flex rounded-full bg-[#1d122d] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition duration-500 hover:-translate-y-0.5 hover:bg-[#2b1a43]"
            >
              Обсудить проект
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
