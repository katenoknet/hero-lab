import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "HERO LAB Kids",
    text: "Творческая AI-неделя для детей: герой, история, визуальный мир и первый мини-мультфильм.",
    tag: "дети 10–13",
    href: "/kids"
  },
  {
    title: "AI Visual Stories",
    text: "Кинематографичные визуальные серии, презентации и истории для личных и брендовых запусков.",
    tag: "визуал",
    href: "mailto:hello@herolab.studio"
  },
  {
    title: "Creative Sprints",
    text: "Камерные лаборатории для команд: идея, стиль, прототип и цельная визуальная система.",
    tag: "команды",
    href: "mailto:hello@herolab.studio"
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-white">
      <section className="relative border-b border-[#eeeaf7] bg-[radial-gradient(circle_at_72%_18%,rgba(218,209,255,0.55),transparent_30rem),linear-gradient(180deg,#ffffff_0%,#fbfaff_100%)] py-16 sm:py-24">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">creative AI laboratory</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.04] text-[#14101d] sm:text-6xl lg:text-7xl">
              HERO LAB создает визуальные миры на стыке магии, смысла и AI
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#74677f]">
              Премиальная творческая лаборатория для детей, авторов и команд.
              Здесь идеи становятся героями, истории обретают форму, а технологии
              работают как мягкий усилитель воображения.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#projects"
                className="rounded-full bg-[#1d122d] px-7 py-3 text-center text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
              >
                Смотреть проекты
              </Link>
              <Link
                href="/kids"
                className="rounded-full border border-[#ded8ec] bg-white/70 px-7 py-3 text-center text-sm font-semibold text-[#1d122d] backdrop-blur transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
              >
                HERO LAB Kids
              </Link>
            </div>
          </div>
          <div className="relative animate-fade-up-delay">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#d9c8ff]/40 blur-3xl" />
            <Image
              src="/images/hero-lab-main.jpg"
              alt="Кинематографичный мир HERO LAB с парящим островом и орхидеями"
              width={1200}
              height={800}
              priority
              className="animate-hero-float relative aspect-[16/10] w-full rounded-[2rem] object-cover shadow-[0_32px_90px_rgba(29,18,45,0.18)]"
            />
          </div>
        </div>
      </section>

      <section id="projects" className="section-shell animate-fade-up-delay-2 py-24">
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">проекты</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-[#14101d] sm:text-5xl">
              Несколько входов в одну лабораторию
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-[#74677f]">
            HERO LAB собирает разные форматы вокруг одного принципа: сначала
            история и визуальный язык, затем AI как инструмент создания.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="group rounded-[2rem] border border-[#eeeaf7] bg-white p-4 shadow-[0_18px_50px_rgba(29,18,45,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(29,18,45,0.1)]"
            >
              <Image
                src="/images/project-placeholder.svg"
                alt=""
                width={900}
                height={640}
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
              <p className="mt-5 text-xs font-semibold uppercase text-[#7a62b7]">{project.tag}</p>
              <h3 className="mt-2 text-2xl font-semibold text-[#14101d]">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#74677f]">{project.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-[#14101d] p-8 text-white shadow-[0_28px_90px_rgba(20,16,29,0.22)] sm:p-10 lg:p-14">
          <p className="text-sm font-semibold uppercase text-[#b9a7ff]">final CTA</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Соберем первый проект HERO LAB?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Напишите идею, возраст участников или задачу. Мы предложим формат,
            ритм и визуальное направление для первой лаборатории.
          </p>
          <a
            href="https://coreapp.ai/app/player/course/69a32a19a7faf301295811b8"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#14101d] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
          >
            Начать
          </a>
        </div>
      </section>
    </div>
  );
}
