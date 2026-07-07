import type { Metadata } from "next";

type PricingVisualType = "start" | "kids" | "session";

export const metadata: Metadata = {
  title: "Прайс",
  description:
    "Прайс HERO LAB AI Studio: видео по готовому ТЗ, индивидуальная работа и пакет из 5 серий."
};

const pricingPlans: {
  title: string;
  price: string;
  note: string;
  icon: string;
  visual: PricingVisualType;
  paymentHref: string;
  features: string[];
  badge?: string;
  highlighted?: boolean;
}[] = [
  {
    title: "Видео по готовому ТЗ",
    price: "10 000 ₽",
    note: "до 1 минуты",
    icon: "🎬",
    visual: "start",
    paymentHref: "https://yookassa.ru/my/i/ak03dR7Wc_ef/l",
    features: [
      "готовая идея / сценарий / структура",
      "ваши фото / референсы / текст",
      "AI-анимация + монтаж",
      "1–2 раунда правок",
      "без созвона и глубокого разбора истории"
    ]
  },
  {
    title: "Индивидуальная работа",
    price: "28 000 ₽",
    note: "до 1 минуты",
    icon: "♙",
    visual: "kids",
    badge: "рекомендуем",
    highlighted: true,
    paymentHref: "https://yookassa.ru/my/i/ak03ZlFwTPFP/l",
    features: [
      "созвон 1,5 часа",
      "разбор истории",
      "сценарий под вас",
      "раскадровка",
      "путь героя / маршрутная карта",
      "AI-анимация + монтаж",
      "2–3 раунда правок"
    ]
  },
  {
    title: "Пакет 5 серий",
    price: "120 000 ₽",
    note: "5 серий до 1 минуты",
    icon: "♕",
    visual: "session",
    paymentHref: "https://yookassa.ru/my/i/ak03Vh1yWZ1O/l",
    features: [
      "персональная работа под вашу историю",
      "единый путь героя",
      "сценарии и раскадровки",
      "AI-анимация + монтаж",
      "выгоднее, чем заказывать по одной серии"
    ]
  }
];

function PriceCard({
  title,
  price,
  note,
  icon,
  visual,
  features,
  badge,
  highlighted,
  paymentHref,
  animationClass = "animate-fade-up"
}: {
  title: string;
  price: string;
  note: string;
  icon: string;
  visual: PricingVisualType;
  features: string[];
  badge?: string;
  highlighted?: boolean;
  paymentHref?: string;
  animationClass?: string;
}) {
  return (
    <article
      className={`group relative flex min-h-[640px] flex-col overflow-hidden rounded-[1.75rem] border px-6 py-7 text-[#1d122d] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_34px_110px_rgba(83,57,150,0.16)] ${animationClass} ${
        highlighted
          ? "border-[#c8b7ef] bg-white shadow-[0_24px_70px_rgba(122,98,183,0.14)] ring-1 ring-[#b9a7ff]/50"
          : "border-[#e6deee] bg-white shadow-[0_18px_58px_rgba(29,18,45,0.04)]"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(145,93,210,0.12),transparent_12rem)]" />
      <div className="pointer-events-none absolute -right-20 -top-14 h-52 w-52 rounded-full bg-white/50 blur-3xl transition duration-700 group-hover:scale-125" />
      <div className="pointer-events-none absolute -bottom-24 left-8 h-48 w-48 rounded-full bg-[#b9a7ff]/20 blur-3xl transition duration-700 group-hover:bg-[#b9a7ff]/35" />
      <div className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.62)_45%,transparent_72%)] opacity-0 transition duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:opacity-100" />
      {badge && (
        <div className="absolute left-1/2 top-5 z-20 -translate-x-1/2 rounded-full bg-[#8f72f2] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-[0_18px_45px_rgba(122,98,183,0.32)]">
          ✦ {badge}
        </div>
      )}

      <div className={`relative z-10 flex flex-1 flex-col ${badge ? "pt-8" : ""}`}>
        <PricingVisual visual={visual} icon={icon} />

        <h2 className="mt-7 min-h-[4rem] text-center text-2xl font-semibold leading-tight text-[#14101d]">{title}</h2>
        <div className="my-5 flex items-center gap-3 text-[#b9a7ff]">
          <span className="h-px flex-1 bg-[#d8d2ec]" />
          <span className="text-xl">✦</span>
          <span className="h-px flex-1 bg-[#d8d2ec]" />
        </div>

        <p className="text-center text-5xl font-semibold leading-none tracking-normal text-[#17121f]">{price}</p>
        <p className="mx-auto mt-4 rounded-full bg-[#f4efff] px-4 py-1.5 text-sm font-semibold text-[#7a62b7]">
          {note}
        </p>

        <ul className="mt-8 space-y-3 border-t border-[#ded8ec] pt-6 text-sm leading-6 text-[#392c50]">
          {features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span aria-hidden="true" className="mt-1 text-[#8f72f2]">✦</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          {paymentHref ? (
            <a
              href={paymentHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#1d122d] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#2b1a43]"
            >
              Оплатить
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center rounded-full bg-[#1d122d]/85 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_52px_rgba(29,18,45,0.14)]"
            >
              Оплатить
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
      <div className="relative mx-auto h-36 w-36 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-2 group-hover:scale-105">
        <div className="absolute inset-3 rounded-[2rem] bg-[radial-gradient(circle_at_35%_24%,rgba(255,255,255,.95),transparent_2.6rem),linear-gradient(135deg,#fff5bd,#f7a8d9_54%,#8ce9c3)] shadow-[0_20px_60px_rgba(214,64,159,0.22)]" />
        <span className="kids-spark absolute left-2 top-8 grid h-9 w-9 place-items-center rounded-full border border-white/60 bg-white/65 text-lg shadow-[0_10px_28px_rgba(214,64,159,0.12)] backdrop-blur">✦</span>
        <span className="kids-float absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-2xl border border-white/70 bg-white/70 text-lg shadow-[0_12px_36px_rgba(122,98,183,0.16)] backdrop-blur">✨</span>
        <span className="kids-drift absolute bottom-4 left-7 grid h-12 w-12 place-items-center rounded-[1.25rem] border border-white/70 bg-white/65 text-xl shadow-[0_12px_36px_rgba(51,199,88,0.14)] backdrop-blur">{icon}</span>
      </div>
    );
  }

  if (visual === "session") {
    return (
      <div className="relative mx-auto h-36 w-32 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-2 group-hover:scale-105">
        <div className="absolute inset-x-3 bottom-0 top-4 rounded-[1.6rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.04)),radial-gradient(circle_at_50%_28%,rgba(199,184,255,.48),transparent_3.5rem)] shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur" />
        <div className="kids-float absolute left-1/2 top-9 h-14 w-11 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#f4eefc,#6e5c8d_65%,#171120)] opacity-90 shadow-[0_0_34px_rgba(199,184,255,0.34)]" />
        <div className="absolute bottom-7 left-1/2 h-11 w-[5.5rem] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,#352742,#100b18)]" />
        <span className="kids-drift absolute right-0 top-2 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-base text-white shadow-[0_0_28px_rgba(199,184,255,.26)] backdrop-blur">{icon}</span>
        <span className="kids-spark absolute bottom-4 left-2 h-px w-24 rotate-[-18deg] bg-white/30" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto h-36 w-36 shrink-0 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-2 group-hover:scale-105">
      <div className="absolute inset-2 rounded-[1.65rem] border border-white/70 bg-white/55 shadow-[0_20px_58px_rgba(83,57,150,0.14)] backdrop-blur-xl" />
      <div className="kids-float absolute left-0 top-9 h-[4.5rem] w-24 -rotate-6 rounded-[1.1rem] bg-[linear-gradient(135deg,#171120,#6f5aa8_56%,#d9f3ff)] shadow-[0_16px_45px_rgba(83,57,150,0.22)]">
        <div className="m-2 aspect-video rounded-lg border border-white/20 bg-white/12" />
      </div>
      <span className="kids-drift absolute right-4 top-1 grid h-11 w-11 place-items-center rounded-2xl border border-white/70 bg-white/70 text-lg shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">🧠</span>
      <span className="kids-spark absolute bottom-8 right-0 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/70 text-base shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">{icon}</span>
      <span className="kids-float-slow absolute bottom-0 left-8 grid h-9 w-9 place-items-center rounded-2xl border border-white/70 bg-white/65 text-base shadow-[0_14px_36px_rgba(83,57,150,0.12)] backdrop-blur">✨</span>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="overflow-hidden bg-white text-[#14101d]">
      <section className="relative overflow-hidden bg-[#fbfaff] py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(218,217,252,0.48),transparent_22rem),radial-gradient(circle_at_82%_18%,rgba(185,167,255,0.3),transparent_24rem)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-20 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.42)_42%,transparent_66%)]" />

        <div className="section-shell relative z-10">
          <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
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
