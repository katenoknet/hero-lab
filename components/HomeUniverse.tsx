"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Inquiry = {
  title: string;
  cta: string;
  fieldLabel: string;
  inquiryType: "session" | "film";
};

type FormatCard = {
  title: string;
  subtitle: string;
  text: string;
  meta: string;
  badge: string;
  prices: {
    label?: string;
    value: string;
    note?: string;
  }[];
  action: string;
  secondaryAction?: string;
  secondaryHref?: string;
  tone: string;
  accent: string;
  visual: "start" | "kids" | "session";
  href?: string;
  inquiry?: Inquiry;
};

const formats: FormatCard[] = [
  {
    title: "AI VIDEO PRODUCTION",
    subtitle: "Cinematic AI-видео под вашу историю",
    text: "Создаем визуальные ролики: идея, сценарий, AI-анимация и монтаж для личных историй, брендов и творческих проектов.",
    meta: "video service",
    badge: "production",
    prices: [{ label: "от", value: "10 000 ₽" }],
    action: "Смотреть прайс",
    href: "/pricing",
    tone: "from-[#ffffff] via-[#f8f6ff] to-[#eef4ff]",
    accent: "text-[#6e59d9]",
    visual: "start"
  },
  {
    title: "HERO LAB KIDS",
    subtitle: "AI-лаборатория для детей 10–13 лет",
    text: "Съёмка • актёрское мастерство • AI • английский через творчество.\n\nСоздай своего героя, оживи мир и сними первый мини-мультфильм.",
    meta: "10–13 лет",
    badge: "experience",
    prices: [
      { label: "Open Day", value: "Бесплатно" },
      { label: "Intensive", value: "25 000 ₽" }
    ],
    action: "Подробнее",
    href: "/kids",
    tone: "from-[#ffffff] via-[#fff8fd] to-[#eefaf2]",
    accent: "text-[#d6409f]",
    visual: "kids"
  },
  {
    title: "INDIVIDUAL CREATIVE SESSION",
    subtitle: "Персональная визуальная трансформация",
    text: "Глубокий VIP-разбор жизненного пути через 7-летние циклы, кризисы и новую версию себя.",
    meta: "1:1 session",
    badge: "experience",
    prices: [{ value: "$250 / 25 000 ₽", note: "2 часа" }],
    action: "Записаться",
    secondaryAction: "Подробнее",
    secondaryHref: "/hero-path",
    inquiry: {
      title: "Individual Creative Session",
      cta: "Записаться",
      fieldLabel: "Какую историю или жизненный этап хотите разобрать?",
      inquiryType: "session"
    },
    tone: "from-[#18121f] via-[#241934] to-[#07050b]",
    accent: "text-[#c7b8ff]",
    visual: "session"
  }
];

const creativeTags = ["AI films", "storytelling", "visual identity", "creative direction", "emotional narratives"];

const manifestFrames = [
  {
    label: "origin",
    src: "/images/manifest-origin.jpg",
    alt: "Дети подходят к миру HERO LAB среди облаков",
    position: "left-0 top-8 w-[72%]"
  },
  {
    label: "hero",
    src: "/images/manifest-hero.jpg",
    alt: "Герои HERO LAB на встрече в футуристическом пространстве",
    position: "right-0 top-28 w-[64%]"
  },
  {
    label: "world",
    src: "/images/manifest-world.jpg",
    alt: "Дети исследуют эмоциональный мир HERO LAB",
    position: "left-8 bottom-24 w-[58%]"
  },
  {
    label: "film",
    src: "/images/manifest-film.jpg",
    alt: "Ребенок смотрит на cinematic-мир HERO LAB",
    position: "right-10 bottom-0 w-[68%]"
  }
];

export function HomeUniverse() {
  const [activeInquiry, setActiveInquiry] = useState<Inquiry | null>(null);

  return (
    <div className="overflow-hidden bg-[#05040a] text-white">
      <section className="relative grid min-h-[calc(100vh-4rem)] place-items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(185,167,255,0.24),transparent_28rem),radial-gradient(circle_at_80%_72%,rgba(91,68,160,0.24),transparent_24rem),linear-gradient(180deg,#05040a_0%,#100b1c_54%,#05040a_100%)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-50 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_36%,transparent_62%)]" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:74px_74px]" />

        <div className="section-shell relative z-10 grid items-center gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold uppercase text-[#b9a7ff]">AI • storytelling • cinematic worlds • transformation</p>
            <h1 className="mt-6 max-w-4xl text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl">
              HERO LAB
            </h1>
            <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-white/90 sm:text-5xl">
              Место, где рождаются герои
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
              Творческая AI-лаборатория для детей и взрослых на стыке кино,
              storytelling, AI и визуальной трансформации.
            </p>
            <a
              href="#manifest"
              onClick={() =>
                trackEvent("cta_click", {
                  cta: "Начать путь",
                  placement: "home_hero",
                  target: "#manifest"
                })
              }
              className="mt-9 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.22)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
            >
              Начать путь
            </a>
          </div>

          <div className="relative animate-fade-up-delay">
            <div className="absolute -inset-8 rounded-[3rem] bg-[#b9a7ff]/20 blur-3xl" />
            <Image
              src="/images/hero-lab-main.jpg"
              alt="Кинематографичный AI-мир HERO LAB с парящим островом и орхидеями"
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="animate-hero-float relative aspect-[16/10] w-full rounded-[2.5rem] object-cover shadow-[0_42px_120px_rgba(0,0,0,0.42)]"
            />
          </div>
        </div>

        <a
          href="#manifest"
          aria-label="Прокрутить к следующему разделу"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs font-semibold uppercase text-white/50"
        >
          scroll
          <span className="h-10 w-px overflow-hidden bg-white/20">
            <span className="block h-5 w-px animate-scroll-line bg-white/80" />
          </span>
        </a>
      </section>

      <section id="manifest" className="bg-white py-24 text-[#14101d]">
        <div className="section-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">о чем HERO LAB</p>
            <h2 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">
              Мы превращаем эмоции, идеи и реальные истории в cinematic-миры,
              персонажей и авторские мультфильмы.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-[#62556f]">
              <p>
                Это творческий способ увидеть себя и свой потенциал.
              </p>
              <p>
                Здесь воображение становится визуальным языком, а человек — автором
                собственного героя и своей истории.
              </p>
            </div>
          </div>

          <div className="relative min-h-[520px]">
            {manifestFrames.map((frame) => (
              <div
                key={frame.label}
                className={`absolute rounded-[2rem] border border-white/60 bg-white/75 p-4 shadow-[0_28px_80px_rgba(29,18,45,0.12)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 ${
                  frame.position
                }`}
              >
                <Image
                  src={frame.src}
                  alt={frame.alt}
                  width={1280}
                  height={853}
                  sizes="(min-width: 1024px) 42vw, 88vw"
                  className="aspect-video w-full rounded-[1.3rem] object-cover"
                />
                <p className="mt-1 text-xl font-semibold">{frame.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="bg-[#fbfaff] py-24 text-[#14101d]">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">входы в HERO LAB</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              Три способа войти в мир HERO LAB
            </h2>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {formats.map((format) => (
              <article
                key={format.title}
                className={`group relative min-h-[380px] overflow-hidden rounded-[1.75rem] border p-5 shadow-[0_22px_70px_rgba(29,18,45,0.08)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_34px_110px_rgba(83,57,150,0.16)] ${
                  format.visual === "session"
                    ? "border-white/10 bg-gradient-to-br text-white"
                    : "border-white/70 bg-gradient-to-br text-[#14101d]"
                } ${format.tone}`}
              >
                <div className="pointer-events-none absolute -right-20 -top-14 h-52 w-52 rounded-full bg-white/30 blur-3xl transition duration-500 group-hover:scale-125" />
                <div className="pointer-events-none absolute -bottom-24 left-8 h-48 w-48 rounded-full bg-[#b9a7ff]/20 blur-3xl transition duration-500 group-hover:bg-[#b9a7ff]/35" />

                <div className="relative grid h-full grid-rows-[auto_1fr_auto] gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${format.accent}`}>{format.meta}</p>
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur ${
                        format.visual === "session"
                          ? "border-white/15 bg-white/10 text-white/70"
                          : "border-white/70 bg-white/45 text-[#7a62b7]"
                      }`}
                    >
                      {format.badge}
                    </span>
                  </div>

                  <div className="grid items-center gap-4 sm:grid-cols-[1fr_130px] lg:grid-cols-1 xl:grid-cols-[1fr_124px]">
                    <div className="relative z-10">
                      <h3 className="max-w-[14rem] text-[1.5rem] font-semibold leading-[1.05]">{format.title}</h3>
                      <p className={`mt-3 text-base font-semibold leading-6 ${format.visual === "session" ? "text-white/80" : "text-[#4e405f]"}`}>
                        {format.subtitle}
                      </p>
                      <p className={`mt-3 max-w-[17rem] whitespace-pre-line text-sm leading-6 ${format.visual === "session" ? "text-white/60" : "text-[#74677f]"}`}>
                        {format.text}
                      </p>
                      <PriceBadges prices={format.prices} visual={format.visual} />
                    </div>
                    <FormatVisual visual={format.visual} />
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className={`h-px flex-1 ${format.visual === "session" ? "bg-white/12" : "bg-[#d8d2ec]"}`} />
                    {format.secondaryAction && format.secondaryHref && (
                      <Link
                        href={format.secondaryHref}
                        onClick={() =>
                          trackEvent("cta_click", {
                            cta: format.secondaryAction,
                            placement: "home_formats",
                            target: format.secondaryHref,
                            product: format.title
                          })
                        }
                        className="shrink-0 rounded-full border border-white/18 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/82 shadow-[0_14px_42px_rgba(29,18,45,0.12)] transition hover:-translate-y-0.5 hover:bg-white/12"
                      >
                        {format.secondaryAction}
                      </Link>
                    )}
                    {format.href ? (
                      <Link
                        href={format.href}
                        target={format.href.startsWith("http") ? "_blank" : undefined}
                        rel={format.href.startsWith("http") ? "noreferrer" : undefined}
                        onClick={() =>
                          trackEvent("cta_click", {
                            cta: format.action,
                            placement: "home_formats",
                            target: format.href,
                            product: format.title
                          })
                        }
                        className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold shadow-[0_14px_42px_rgba(29,18,45,0.12)] transition hover:-translate-y-0.5 ${
                          format.visual === "session"
                            ? "bg-white text-[#14101d] hover:bg-[#f4f1ff]"
                            : "bg-[#14101d] text-white hover:bg-[#2b1a43]"
                        }`}
                      >
                        {format.action}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (format.inquiry) {
                            trackEvent("cta_click", {
                              cta: format.action,
                              placement: "home_formats",
                              product: format.title
                            });
                            setActiveInquiry(format.inquiry);
                          }
                        }}
                        className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold shadow-[0_14px_42px_rgba(29,18,45,0.12)] transition hover:-translate-y-0.5 ${
                          format.visual === "session"
                            ? "bg-white text-[#14101d] hover:bg-[#f4f1ff]"
                            : "bg-[#14101d] text-white hover:bg-[#2b1a43]"
                        }`}
                      >
                        {format.action}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 text-[#14101d]">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-[#d9c8ff]/40 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_32px_100px_rgba(29,18,45,0.18)]">
              <Image
                src="/images/kristina-portrait-main.jpg"
                alt="Кристина Коробкова, founder и creative director HERO LAB"
                width={590}
                height={886}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">founder / creative director</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              Кристина — режиссёр визуальных миров HERO LAB.
            </h2>
            <div className="mt-7 space-y-4 text-lg leading-8 text-[#62556f]">
              <p>
                Фотограф, режиссёр и creative director с международным опытом работы между Россией и США.
              </p>
              <p>
                Обучалась в New York Film Academy и Санкт-Петербургском университете информационных технологий,
                исследуя кино, storytelling, визуальный язык и digital-среду.
              </p>
              <p>
                Больше 10 лет Кристина работает на стыке фото, кино, AI и emotional storytelling, создавая
                cinematic-миры, где технологии становятся инструментом воображения, самовыражения и внутренней
                трансформации.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {creativeTags.map((tag) => (
                <span key={tag} className="rounded-full border border-[#ded8ec] px-4 py-2 text-sm font-semibold text-[#4e405f]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-white">
        <div className="section-shell">
          <div className="overflow-hidden rounded-[2rem] bg-[#1d122d] shadow-[0_28px_90px_rgba(29,18,45,0.18)]">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.72fr_1.28fr] lg:p-12">
              <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <p className="text-sm font-semibold uppercase text-[#c9b9e6]">миссия HERO LAB</p>
                <div className="flex flex-wrap gap-2">
                  {["ideas", "emotions", "worlds"].map((item) => (
                    <span key={item} className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/60">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <p className="max-w-5xl text-2xl font-semibold leading-9 sm:text-3xl sm:leading-[1.35]">
                Сегодня HERO LAB помогает детям и взрослым проявляться и выражать себя через творчество, а через путь
                героя познавать себя, раскрывать своё мышление, проявляться и превращать идеи, эмоции и внутренние
                состояния в собственные визуальные миры.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#05040a] py-28 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(185,167,255,0.28),transparent_30rem),linear-gradient(180deg,#05040a,#120b1f)]" />
        <div className="section-shell relative">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-[#b9a7ff]">hero product</p>
              <h2 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-7xl">
                Авторский AI-фильм
              </h2>
              <p className="mt-6 max-w-2xl text-xl leading-9 text-white/75">
                Создание cinematic AI-фильма на основе вашей реальной истории:
                идея, сценарий, персонажи, сцены, монтаж и финальный фильм.
              </p>
              <button
                type="button"
                onClick={() =>
                  setActiveInquiry({
                    title: "Авторский AI-фильм",
                    cta: "Обсудить проект",
                    fieldLabel: "О чем история?",
                    inquiryType: "film"
                  })
                }
                className="mt-9 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#14101d] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
              >
                Обсудить проект
              </button>
            </div>
            <div className="min-h-[460px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-3 shadow-[0_32px_120px_rgba(0,0,0,0.35)] backdrop-blur">
              <Image
                src="/images/author-ai-film-main.png"
                alt="До и после: авторский AI-фильм раскрывает историю героя"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="h-full min-h-[430px] w-full rounded-[2rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-24 text-[#14101d]">
        <div className="section-shell text-center">
          <p className="text-sm font-semibold uppercase text-[#7a62b7]">final CTA</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-5xl font-semibold leading-tight sm:text-7xl">
            Каждая история может стать миром.
          </h2>
          <a
            href="#projects"
            className="mt-9 inline-flex rounded-full bg-[#14101d] px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
          >
            Собрать свой HERO PROJECT
          </a>
        </div>
      </section>

      {activeInquiry && <InquiryModal inquiry={activeInquiry} onClose={() => setActiveInquiry(null)} />}
    </div>
  );
}

function PriceBadges({ prices, visual }: { prices: FormatCard["prices"]; visual: FormatCard["visual"] }) {
  return (
    <div className="mt-4 flex max-w-full flex-wrap gap-2">
      {prices.map((price) => (
        <span
          key={`${price.label ?? "price"}-${price.value}`}
          className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold shadow-[0_12px_34px_rgba(29,18,45,0.08)] backdrop-blur-md ${
            visual === "session"
              ? "border-white/20 bg-white/8 text-white/82"
              : "border-white/70 bg-white/60 text-[#241934]"
          }`}
        >
          {price.label && (
            <span className={visual === "session" ? "text-white/45" : "text-[#7a62b7]"}>
              {price.label}
            </span>
          )}
          <span className="whitespace-nowrap">
            {price.value}
          </span>
          {price.note && (
            <span className={visual === "session" ? "text-white/45" : "text-[#74677f]"}>
              {price.note}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function FormatVisual({ visual }: { visual: FormatCard["visual"] }) {
  if (visual === "kids") {
    return (
      <div className="relative mx-auto h-32 w-32 shrink-0 transition duration-500 group-hover:rotate-2 group-hover:scale-105">
        <div className="absolute inset-3 rounded-[2rem] bg-[radial-gradient(circle_at_35%_24%,rgba(255,255,255,.95),transparent_2.6rem),linear-gradient(135deg,#fff5bd,#f7a8d9_54%,#8ce9c3)] shadow-[0_20px_60px_rgba(214,64,159,0.22)]" />
        <span className="kids-spark absolute left-2 top-8 grid h-9 w-9 place-items-center rounded-full border border-white/60 bg-white/65 text-lg shadow-[0_10px_28px_rgba(214,64,159,0.12)] backdrop-blur">✦</span>
        <span className="kids-float absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-2xl border border-white/70 bg-white/70 text-lg shadow-[0_12px_36px_rgba(122,98,183,0.16)] backdrop-blur">✨</span>
        <span className="kids-drift absolute bottom-4 left-7 grid h-12 w-12 place-items-center rounded-[1.25rem] border border-white/70 bg-white/65 text-xl shadow-[0_12px_36px_rgba(51,199,88,0.14)] backdrop-blur">🎬</span>
      </div>
    );
  }

  if (visual === "session") {
    return (
      <div className="relative mx-auto h-36 w-32 shrink-0 transition duration-500 group-hover:-rotate-2 group-hover:scale-105">
        <div className="absolute inset-x-3 bottom-0 top-4 rounded-[1.6rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.04)),radial-gradient(circle_at_50%_28%,rgba(199,184,255,.48),transparent_3.5rem)] shadow-[0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur" />
        <div className="kids-float absolute left-1/2 top-9 h-14 w-11 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#f4eefc,#6e5c8d_65%,#171120)] opacity-90 shadow-[0_0_34px_rgba(199,184,255,0.34)]" />
        <div className="absolute bottom-7 left-1/2 h-11 w-[5.5rem] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,#352742,#100b18)]" />
        <span className="kids-drift absolute right-0 top-2 h-9 w-9 rounded-full border border-white/15 bg-white/10 shadow-[0_0_28px_rgba(199,184,255,.26)] backdrop-blur" />
        <span className="kids-spark absolute bottom-4 left-2 h-px w-24 rotate-[-18deg] bg-white/30" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto h-32 w-32 shrink-0 transition duration-500 group-hover:rotate-2 group-hover:scale-105">
      <div className="absolute inset-2 rounded-[1.65rem] border border-white/70 bg-white/55 shadow-[0_20px_58px_rgba(83,57,150,0.14)] backdrop-blur-xl" />
      <div className="kids-float absolute left-0 top-8 h-[4.5rem] w-24 -rotate-6 rounded-[1.1rem] bg-[linear-gradient(135deg,#171120,#6f5aa8_56%,#d9f3ff)] shadow-[0_16px_45px_rgba(83,57,150,0.22)]">
        <div className="m-2 aspect-video rounded-lg border border-white/20 bg-white/12" />
      </div>
      <span className="kids-drift absolute right-4 top-1 grid h-11 w-11 place-items-center rounded-2xl border border-white/70 bg-white/70 text-lg shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">🧠</span>
      <span className="kids-spark absolute bottom-8 right-0 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/70 text-base shadow-[0_14px_36px_rgba(83,57,150,0.15)] backdrop-blur">✨</span>
      <span className="kids-float-slow absolute bottom-0 left-8 grid h-9 w-9 place-items-center rounded-2xl border border-white/70 bg-white/65 text-base shadow-[0_14px_36px_rgba(83,57,150,0.12)] backdrop-blur">🌌</span>
    </div>
  );
}

function InquiryModal({ inquiry, onClose }: { inquiry: Inquiry; onClose: () => void }) {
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
      body: JSON.stringify({
        ...payload,
        inquiryType: inquiry.inquiryType,
        productTitle: inquiry.title
      })
    });

    if (response.ok) {
      form.reset();
      setStatus("success");
      trackEvent("form_submit", {
        form_name: "inquiry",
        inquiry_type: inquiry.inquiryType,
        product: inquiry.title
      });
      return;
    }

    setStatus("error");
  }

  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-[#05040a]/70 px-4 py-6 backdrop-blur-md" role="dialog" aria-modal="true">
      <div className="w-full max-w-xl rounded-[2rem] border border-[#eeeaf7] bg-white p-5 text-[#14101d] shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">{inquiry.title}</p>
            <h3 className="mt-2 text-3xl font-semibold leading-tight">{inquiry.cta}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#eeeaf7] text-xl text-[#74677f] transition hover:bg-[#f8f7ff] hover:text-[#14101d]"
            aria-label="Закрыть форму"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <ModalField label="Имя" name="name" required />
          <ModalField label="Telegram" name="telegram" required />
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#4e405f]">{inquiry.fieldLabel}</span>
            <textarea
              name="topic"
              rows={4}
              required
              className="w-full rounded-2xl border border-[#d9cde4] bg-white px-4 py-3 text-base outline-none transition focus:border-[#7a62b7]"
            />
          </label>
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex rounded-full bg-[#14101d] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? "Отправляем..." : "Отправить"}
          </button>
          {status === "success" && (
            <p className="rounded-2xl bg-[#f4f1ff] px-4 py-3 text-sm font-semibold">
              Спасибо! Заявка отправлена. Мы скоро свяжемся с вами.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-2xl bg-[#fff4f4] px-4 py-3 text-sm font-semibold text-[#8a2b2b]">
              Не получилось отправить заявку. Попробуйте еще раз.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function ModalField({ label, name, required = false }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-[#4e405f]">{label}</span>
      <input
        name={name}
        required={required}
        className="h-12 w-full rounded-2xl border border-[#d9cde4] bg-white px-4 text-base outline-none transition focus:border-[#7a62b7]"
      />
    </label>
  );
}
