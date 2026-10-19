import type { Metadata } from "next";
import Image from "next/image";
import { KidsSignupForm } from "@/components/KidsSignupForm";
import { RevealSection } from "@/components/RevealSection";

export const metadata: Metadata = {
  title: "HERO LAB KIDS — AI-лаборатория для детей 10–14 лет",
  description:
    "Творческие мастер-классы и интенсивы HERO LAB KIDS, где дети через анимации, AI и storytelling учатся понимать эмоции и создавать собственные истории.",
  alternates: {
    canonical: "https://www.herolab.studio/kids"
  },
  openGraph: {
    title: "HERO LAB KIDS — AI-лаборатория для детей 10–14 лет",
    description:
      "AI-лаборатория для детей 10–14 лет: анимации, storytelling, эмоции, воображение и собственные истории.",
    url: "https://www.herolab.studio/kids",
    images: [
      {
        url: "/images/kids-hero-emotions.jpg",
        width: 1400,
        height: 933,
        alt: "Дети создают эмоциональные AI-истории в HERO LAB KIDS"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/kids-hero-emotions.jpg"]
  }
};

const results = [
  {
    icon: "💜",
    title: "Эмоциональный интеллект",
    text: "Дети учатся понимать свои состояния, называть эмоции и чувствовать больше уверенности в себе."
  },
  {
    icon: "🧠",
    title: "Креативное и логическое мышление",
    text: "Идеи превращаются в понятную структуру: герой, мир, сценарий, сцены и визуальная последовательность."
  },
  {
    icon: "🎤",
    title: "Самовыражение и выступления",
    text: "Ребенок пробует проявляться через голос, образ, камеру, презентацию и творческую подачу."
  },
  {
    icon: "👥",
    title: "Командная работа",
    text: "Дети учатся слышать друг друга, собирать идеи вместе и презентовать свои решения."
  },
  {
    icon: "🎬",
    title: "Персонажи, миры и AI-анимация",
    text: "Участники создают собственные визуальные истории, героев и маленькие анимационные сцены."
  }
];

const kidReasons = [
  {
    title: "Свой герой",
    text: "Персонаж, которого ребенок придумал сам.",
    label: "Pixar-style child creating a character"
  },
  {
    title: "Свой мир",
    text: "Визуальная вселенная в духе любимых игр и мультфильмов.",
    label: "Minecraft-inspired animated world"
  },
  {
    title: "Своя история",
    text: "Визуальная идея, которую ребенок может показать и объяснить другим.",
    label: "presentation of a visual AI story"
  }
];

const parentTrust = [
  { icon: "", text: "Не пассивный экран, а активное творчество" },
  { icon: "👥", text: "Творческие группы для детей и подростков" },
  { icon: "🧠", text: "Безопасное знакомство с AI" },
  { icon: "🎬", text: "Финальный результат, которым ребенок гордится" },
  { icon: "🎤", text: "Развивается речь, презентация идей и уверенность" },
  { icon: "✨", text: "Развивается воображение, речь, уверенность и умение проявляться" }
];

const processItems = [
  { label: "трейлер", title: "Процесс" },
  { label: "работа", title: "Пример работы 01" },
  { label: "работа", title: "Пример работы 02" }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase text-[#7a62b7]">{children}</p>;
}

function VisualPlaceholder({
  label,
  src,
  className = "",
  showBadge = true
}: {
  label: string;
  src?: string;
  className?: string;
  showBadge?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden rounded-[1.75rem] bg-[#221534] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          width={1280}
          height={853}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_24%,rgba(218,209,255,.5),transparent_18rem),radial-gradient(circle_at_78%_12%,rgba(196,177,235,.55),transparent_20rem),linear-gradient(145deg,#241632_0%,#6f5aa8_52%,#ffffff_100%)]" />
      )}
      {showBadge && (
        <div className="absolute bottom-6 right-7 rounded-full bg-white/92 px-4 py-2 text-xs font-semibold text-[#1d122d] shadow-[0_12px_30px_rgba(29,18,45,0.18)] backdrop-blur">
          HERO LAB KIDS
        </div>
      )}
    </div>
  );
}

export default function KidsPage() {
  return (
    <div className="bg-white text-[#14101d]">
      <section className="section-shell grid min-h-[calc(100vh-4rem)] items-center gap-12 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
        <div>
          <SectionLabel>HERO LAB KIDS</SectionLabel>
          <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.03] sm:text-6xl lg:text-7xl">
            AI-лаборатория
          </h1>
          <p className="mt-3 text-2xl font-semibold leading-tight text-[#7a62b7] sm:text-3xl">
            для детей 10–14 лет
          </p>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4e405f]">
            Творческие мастер-классы и интенсивы, где дети через анимации, AI и storytelling учатся понимать свои эмоции,
            раскрывать воображение и создавать собственные истории.
          </p>
          <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-[#1d122d]">
            Эмоции • персонажи • визуальные миры • AI-анимация • презентация идей.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#74677f]">
            Не просто “сидеть в телефоне”, а раскрывать фантазию, пробовать новые инструменты и учиться быть автором
            своей истории.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#signup"
              data-track-event="cta_click"
              data-track-payload={JSON.stringify({
                cta: "Записать ребенка",
                placement: "kids_hero",
                target: "#signup"
              })}
              className="rounded-full bg-[#1d122d] px-7 py-3 text-center text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
            >
              Записать ребенка
            </a>
            <a
              href="mailto:hello@herolab.studio"
              data-track-event="cta_click"
              data-track-payload={JSON.stringify({
                cta: "Задать вопрос",
                placement: "kids_hero",
                target: "mailto:hello@herolab.studio"
              })}
              className="rounded-full border border-[#cfc3df] px-7 py-3 text-center text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
            >
              Задать вопрос
            </a>
          </div>
          <p className="mt-8 border-t border-[#ddd1e8] pt-5 text-sm font-medium text-[#74677f]">
            Мастер-классы • интенсивы • творческие группы
          </p>
        </div>

        <div>
          <div className="overflow-hidden rounded-[2rem] shadow-[0_18px_58px_rgba(29,18,45,0.08)]">
            <video
              className="aspect-[4/3] w-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              poster="/images/kids-hero-emotions.jpg"
              aria-label="Видео HERO LAB KIDS: дети создают героя, мир и визуальную AI-историю"
            >
              <source src="/videos/kids-hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionLabel>программа</SectionLabel>
            <h2 className="mt-3 max-w-md text-5xl font-semibold leading-[1.05] sm:text-6xl">
              Что развивает программа
            </h2>
            <div className="relative mt-16 h-56 w-56" aria-hidden="true">
              <div className="absolute left-4 top-8 h-36 w-36 rounded-[2rem] bg-[linear-gradient(135deg,#ffe9a8_0%,#f8a4d8_55%,#a7e7cf_100%)] shadow-[0_28px_90px_rgba(214,64,159,0.22)]" />
              <span className="kids-float absolute right-6 top-0 grid h-20 w-20 place-items-center rounded-[1.5rem] bg-white text-3xl shadow-[0_22px_70px_rgba(122,98,183,0.16)]">✨</span>
              <span className="kids-drift absolute bottom-10 left-24 grid h-16 w-16 place-items-center rounded-full bg-white text-2xl shadow-[0_18px_58px_rgba(29,18,45,0.12)]">🎬</span>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {results.map((item) => (
              <article
                key={item.title}
                className="relative min-h-[168px] overflow-hidden rounded-[1.75rem] border border-[#e6deee] bg-white p-7 shadow-[0_18px_58px_rgba(29,18,45,0.04)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(122,98,183,0.12)]"
              >
                <span className="kids-spark absolute right-7 top-5 grid h-14 w-14 place-items-center rounded-[1.25rem] bg-white text-2xl shadow-[0_18px_52px_rgba(122,98,183,0.12)]">
                  {item.icon}
                </span>
                <h3 className="max-w-[17rem] pr-14 text-2xl font-semibold leading-tight">{item.title}</h3>
                <p className="mt-6 max-w-[21rem] text-base leading-7 text-[#74677f]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1d122d] py-20 text-white">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-[#c9b9e6]">детям интересно</p>
              <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
                Почему детям это нравится?
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-white/75">
              Потому что ребенок придумывает героя, мир и визуальную историю, где главным автором становится он сам.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {kidReasons.map((item) => (
              <article key={item.title}>
                <VisualPlaceholder
                  label={item.label}
                  src={
                    item.title === "Свой герой"
                      ? "/images/home-format-start.jpg"
                      : item.title === "Свой мир"
                        ? "/images/home-format-kids.jpg"
                        : "/images/home-format-session.jpg"
                  }
                  className="aspect-[4/5]"
                />
                <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-7 text-white/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <RevealSection>
            <SectionLabel>родителям спокойно</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Почему родители выбирают HERO LAB KIDS?
            </h2>
            <div className="mt-8 flex gap-3 text-3xl" aria-hidden="true">
              <span>🎬</span>
              <span>✨</span>
              <span>✦</span>
            </div>
          </RevealSection>
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {parentTrust.map((item, index) => (
                <RevealSection
                  key={item.text}
                  delay={120 + index * 80}
                  className="rounded-3xl bg-[#f8f7ff] p-6 text-lg font-semibold leading-7 transition-[transform,box-shadow,background-color] duration-300 ease-out hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_42px_rgba(117,103,232,0.10)]"
                >
                  {item.icon && <p className="text-2xl">{item.icon}</p>}
                  <p className={item.icon ? "mt-3" : ""}>{item.text}</p>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pb-20">
        <div className="rounded-[2rem] bg-[#1d122d] px-7 py-10 text-white shadow-[0_28px_90px_rgba(29,18,45,0.16)] sm:px-10 lg:px-12">
          <p className="max-w-5xl text-3xl font-semibold leading-tight sm:text-4xl sm:leading-tight">
            HERO LAB помогает детям перейти от потребления контента — к созданию и стать режиссером собственной истории.
          </p>
        </div>
      </section>

      <section className="border-y border-[#eeeaf7] bg-[#fbfaff] py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div>
            <VisualPlaceholder
              label="Премиальный портрет Кристины Коробковой, наставника HERO LAB KIDS"
              src="/images/kristina-hero-lab.jpg"
              className="aspect-[4/5]"
              showBadge={false}
            />
          </div>
          <div>
            <SectionLabel>наставник</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Эту неделю проведет Кристина Коробкова
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-[#63546f]">
              <p>
                Кристина — режиссер, продюсер и создатель HERO LAB. Больше 10 лет она работала в фото- и видеоиндустрии,
                жила в США и изучала, как через визуальные истории, кино и образы можно передавать эмоции, внутренние
                состояния и трансформацию человека. Сегодня Кристина создает авторский проект HERO LAB — пространство
                на стыке storytelling, кино, AI и воображения.
              </p>
              <p>
                На занятиях дети не просто знакомятся с нейросетями. Они учатся экологично использовать AI — не только
                потреблять контент, а создавать собственные миры, героев, эмоции и AI-анимации. Через кино,
                визуальный storytelling, актерские практики и анимацию ребенок проходит путь автора: от первой идеи
                до собственной премьеры.
              </p>
            </div>
            <RevealSection
              as="blockquote"
              delay={120}
              className="relative mt-8 overflow-hidden rounded-[1.75rem] border border-[#dcd3f5] bg-[#fbfaff] p-6 text-[#1d122d] shadow-[0_18px_54px_rgba(117,103,232,0.08)] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#7567e8]/10"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-[#dcd3f5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7567e8]">
                    Мысль наставника
                  </span>
                  <span aria-hidden="true" className="text-6xl font-semibold leading-none text-[#7567e8]/18">
                    “
                  </span>
                </div>
                <p className="mt-5 border-l-2 border-[#7567e8] pl-5 text-xl font-medium leading-8 sm:text-2xl sm:leading-9">
                  Для меня важно, чтобы ребенок почувствовал: его воображение — это сила. А AI сегодня — новая кисточка
                  художника, через которую можно проявлять себя, создавать миры и рассказывать собственные истории.
                </p>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.14em] text-[#8b7ba0]">
                  Кристина Коробкова
                </p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="max-w-3xl">
          <SectionLabel>как это происходит</SectionLabel>
          <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
            От идеи до своей истории
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#62556f]">
            Дети придумывают героя, пробуют себя в кадре, работают с голосом, эмоциями и визуальными образами,
            а затем собирают собственную историю.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {processItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-[1.75rem] bg-[#1d122d] p-3 text-white">
              <Image
                src={
                  item.title === "Процесс"
                    ? "/images/manifest-origin.jpg"
                    : item.title === "Пример работы 01"
                      ? "/images/manifest-hero.jpg"
                      : "/images/manifest-film.jpg"
                }
                alt={`HERO LAB KIDS — ${item.title.toLowerCase()}`}
                width={1280}
                height={853}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-video w-full rounded-[1.25rem] object-cover"
              />
              <p className="mt-5 text-sm font-semibold uppercase text-[#c9b9e6]">{item.label}</p>
              <h3 className="mt-2 text-2xl font-semibold">{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section id="signup" className="bg-[#1d122d] py-20 text-white">
        <div className="section-shell">
          <div className="grid gap-10 rounded-[2rem] bg-[#28193b] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-[#b9a7ff]">Форматы</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">
                  Сезонные мастер-классы, интенсивы и творческие группы
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
                  Для детей и подростков. Иногда проводятся семейные и взрослые программы. Следите за ближайшими
                  наборами.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                {["10–14 лет", "мастер-классы", "интенсивы"].map((item) => (
                  <span key={item} className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-white p-5 text-[#1d122d] shadow-[0_24px_70px_rgba(20,16,29,0.14)] sm:p-7">
              <h3 className="text-3xl font-semibold leading-tight">Записать ребенка</h3>
              <p className="mt-3 text-base leading-7 text-[#74677f]">
                Оставьте заявку — мы свяжемся с вами и подтвердим участие.
              </p>
              <div className="mt-6">
                <KidsSignupForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
