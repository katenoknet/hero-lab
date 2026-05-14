import Image from "next/image";
import { KidsSignupForm } from "@/components/KidsSignupForm";

const results = [
  {
    title: "Собственного героя",
    text: "Не просто картинку, а персонажа с характером, историей и своим визуальным миром."
  },
  {
    title: "Мини-мультфильм",
    text: "Короткую анимационную историю со сценами, озвучкой и финальной премьерой."
  },
  {
    title: "Уверенность в творчестве",
    text: "Ребенок увидит, что может создавать большие идеи сам — от первого образа до готового результата."
  },
  {
    title: "Новый взгляд на AI",
    text: "AI становится не развлечением ради скроллинга, а инструментом воображения, сценария и визуального мышления."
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
    title: "Своя премьера",
    text: "Финальный показ маленького фильма.",
    label: "premiere of a mini-movie"
  }
];

const parentTrust = [
  "Не пассивный экран, а активное творчество",
  "Маленькая группа 5–8 участников",
  "Безопасное знакомство с AI",
  "Финальный результат, которым ребенок гордится"
];

const formats = [
  {
    title: "Open Day",
    time: "7 июня • 10:00–12:00",
    price: "Бесплатно по регистрации"
  },
  {
    title: "Intensive",
    time: "9–13 июня • 10:00–12:00",
    price: "10 000 ₽ за всю программу"
  },
  {
    title: "Guest Day",
    time: "Разовое участие",
    price: "3 000 ₽ за день"
  }
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold uppercase text-[#7a62b7]">{children}</p>;
}

function VisualPlaceholder({
  label,
  className = ""
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden rounded-[1.75rem] bg-[#221534] ${className}`}
    >
      {/* Placeholder image direction: cinematic, warm, Pixar/Minecraft-inspired visual zone. */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_32%_24%,rgba(218,209,255,.5),transparent_18rem),radial-gradient(circle_at_78%_12%,rgba(196,177,235,.55),transparent_20rem),linear-gradient(145deg,#241632_0%,#6f5aa8_52%,#ffffff_100%)]" />
      <div className="absolute inset-x-8 bottom-8 h-32 rounded-t-[5rem] bg-white/20 backdrop-blur-sm" />
      <div className="absolute bottom-10 left-10 h-20 w-20 rounded-full bg-white/80" />
      <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/40" />
      <div className="absolute bottom-6 right-7 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#1d122d]">
        HERO LAB KIDS
      </div>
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
            Создай свой первый мультфильм
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4e405f]">
            За 5 дней дети 10–13 лет создают собственного героя, придумывают
            историю и собирают мини-мультфильм в стиле Pixar или Minecraft.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#74677f]">
            Это не просто знакомство с AI. Это творческая лаборатория, где ребенок
            становится автором: придумывает героя, собирает визуальный мир,
            озвучивает персонажей и показывает результат на финальной премьере.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#signup"
              className="rounded-full bg-[#1d122d] px-7 py-3 text-center text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
            >
              Записать ребенка
            </a>
            <a
              href="mailto:hello@herolab.studio"
              className="rounded-full border border-[#cfc3df] px-7 py-3 text-center text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
            >
              Задать вопрос
            </a>
          </div>
          <p className="mt-8 border-t border-[#ddd1e8] pt-5 text-sm font-medium text-[#74677f]">
            5–8 участников • Санкт-Петербург • 10–13 лет • 9–13 июня
          </p>
        </div>

        <div>
          <div className="overflow-hidden rounded-[2rem] bg-[#1d122d] p-2 shadow-lift">
            <Image
              src="/images/hero-lab-main.jpg"
              alt="Кинематографичный постер HERO LAB KIDS: ребенок создает героя и мир для мини-мультфильма"
              width={1200}
              height={800}
              priority
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <SectionLabel>результат</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Что ребенок унесет с собой?
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {results.map((item) => (
              <article key={item.title} className="rounded-3xl border border-[#e1d6e9] bg-white/60 p-6">
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-[#74677f]">{item.text}</p>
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
              Потому что это похоже на создание собственного мира: как в Pixar,
              Minecraft или любимом мультфильме — только главный автор здесь сам ребенок.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {kidReasons.map((item) => (
              <article key={item.title}>
                <VisualPlaceholder label={item.label} className="aspect-[4/5]" />
                <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-base leading-7 text-white/70">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <SectionLabel>родителям спокойно</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Почему родители выбирают HERO LAB KIDS?
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {parentTrust.map((item) => (
              <div key={item} className="rounded-3xl bg-[#f8f7ff] p-6 text-lg font-semibold leading-7">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#eeeaf7] bg-[#fbfaff] py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div>
            <VisualPlaceholder
              label="Премиальный портрет Кристины Коробковой, наставника HERO LAB KIDS"
              className="aspect-[4/5]"
            />
          </div>
          <div>
            <SectionLabel>наставник</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Эту неделю проведет Кристина Коробкова
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-[#63546f]">
              <p>
                Кристина — режиссер, продюсер и создатель HERO LAB. Она работает
                на стыке кино, storytelling и AI и помогает детям не просто пользоваться
                нейросетями, а превращать идеи в настоящие истории.
              </p>
              <p>
                На занятиях ребенок проходит путь от первой фантазии до собственного
                мини-мультфильма: с героем, визуальным миром, сценами, озвучкой и премьерой.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-[#7a62b7] pl-5 text-2xl leading-9 text-[#1d122d]">
              “Для меня важно, чтобы ребенок почувствовал: «Я могу придумать мир — и оживить его».”
            </blockquote>
          </div>
        </div>
      </section>

      <section id="format" className="section-shell py-20">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <SectionLabel>участие</SectionLabel>
            <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              Формат участия
            </h2>
            <p className="mt-5 text-base leading-7 text-[#74677f]">
              Количество мест ограничено: 5–8 участников в группе.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {formats.map((item, index) => (
              <article
                key={item.title}
                className={`rounded-3xl p-6 ${index === 1 ? "bg-[#1d122d] text-white" : "border border-[#e1d6e9] bg-white/60"}`}
              >
                <p className={`text-sm font-semibold uppercase ${index === 1 ? "text-[#b9a7ff]" : "text-[#7a62b7]"}`}>
                  {item.title}
                </p>
                <h3 className="mt-8 text-xl font-semibold">{item.time}</h3>
                <p className={`mt-4 text-base leading-7 ${index === 1 ? "text-white/75" : "text-[#74677f]"}`}>
                  {item.price}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="signup" className="bg-[#1d122d] py-20 text-white">
        <div className="section-shell">
          <div className="grid gap-10 rounded-[2rem] bg-[#28193b] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-[#b9a7ff]">ФИНАЛЬНЫЙ АКЦЕНТ</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-6xl">
                  Возможно, это будет первый мультфильм вашего ребенка.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
                  И тот самый момент, когда он увидит: его идеи могут стать настоящей историей.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                {["5–8 участников", "10–13 лет", "финальная премьера"].map((item) => (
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
