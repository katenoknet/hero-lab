"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const startUrl = "https://coreapp.ai/app/player/course/69a32a19a7faf301295811b8";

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
  action: string;
  tone: string;
  href?: string;
  inquiry?: Inquiry;
};

const formats: FormatCard[] = [
  {
    title: "MINI AI START PACK",
    subtitle: "Первый вход в AI-storytelling",
    text: "Мини-лаборатория для тех, кто хочет почувствовать язык промтов, cinematic AI-видео и визуального мышления.",
    meta: "self-paced",
    action: "Начать обучение",
    href: startUrl,
    tone: "from-[#ffffff] via-[#faf8ff] to-[#eef0ff]"
  },
  {
    title: "HERO LAB KIDS",
    subtitle: "AI-лаборатория для детей",
    text: "Детский вход в мир HERO LAB: герой, история, визуальная вселенная и первый мини-мультфильм.",
    meta: "10–13 лет",
    action: "Подробнее",
    href: "/kids",
    tone: "from-[#ffffff] via-[#fbfaff] to-[#f4efff]"
  },
  {
    title: "INDIVIDUAL CREATIVE SESSION",
    subtitle: "Персональная визуальная трансформация",
    text: "Глубокая creative session для истории, нового образа, контента, позиционирования и проявленности.",
    meta: "1:1 session",
    action: "Записаться",
    inquiry: {
      title: "INDIVIDUAL CREATIVE SESSION",
      cta: "Записаться",
      fieldLabel: "Что хотите разобрать?",
      inquiryType: "session"
    },
    tone: "from-[#ffffff] via-[#f8f6ff] to-[#edf4ff]"
  }
];

const creativeTags = ["AI films", "storytelling", "visual identity", "creative direction", "emotional narratives"];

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
              Кинематографичная AI-лаборатория, где личные идеи, эмоции и истории
              превращаются в визуальные миры.
            </p>
            <a
              href="#manifest"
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
              Это не про обучение инструментам. Это про рождение визуального языка.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-[#62556f]">
              <p>
                HERO LAB начинается там, где идея становится образом. Мы берем
                чувство, воспоминание, внутренний конфликт или мечту — и собираем из
                них героя, мир, сценарий и визуальную систему.
              </p>
              <p>
                AI здесь не заменяет автора. Он раскрывает глубину истории, ускоряет
                поиск формы и помогает увидеть себя в новом cinematic измерении.
              </p>
            </div>
          </div>

          <div className="relative min-h-[520px]">
            {["origin", "hero", "world", "film"].map((label, index) => (
              <div
                key={label}
                className={`absolute rounded-[2rem] border border-white/60 bg-white/75 p-4 shadow-[0_28px_80px_rgba(29,18,45,0.12)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 ${
                  [
                    "left-0 top-8 w-[72%]",
                    "right-0 top-28 w-[64%]",
                    "left-8 bottom-24 w-[58%]",
                    "right-10 bottom-0 w-[68%]"
                  ][index]
                }`}
              >
                <div className="aspect-video rounded-[1.3rem] bg-[radial-gradient(circle_at_30%_24%,rgba(185,167,255,.45),transparent_10rem),linear-gradient(135deg,#171120,#6f5aa8_55%,#f8f7ff)]" />
                <p className="mt-4 text-xs font-semibold uppercase text-[#7a62b7]">frame 0{index + 1}</p>
                <p className="mt-1 text-xl font-semibold">{label}</p>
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
                className={`group relative min-h-[520px] overflow-hidden rounded-[2rem] border border-[#eeeaf7] bg-gradient-to-br ${format.tone} p-6 shadow-[0_22px_70px_rgba(29,18,45,0.08)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01] hover:border-[#cfc4ff] hover:shadow-[0_34px_110px_rgba(83,57,150,0.16)]`}
              >
                <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#b9a7ff]/20 blur-3xl transition duration-500 group-hover:bg-[#b9a7ff]/40" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase text-[#7a62b7]">{format.meta}</p>
                    <h3 className="mt-5 text-3xl font-semibold leading-tight">{format.title}</h3>
                    <p className="mt-4 text-xl leading-7 text-[#4e405f]">{format.subtitle}</p>
                  </div>

                  <div className="my-10 aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#171120]">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,.45),transparent_9rem),radial-gradient(circle_at_76%_18%,rgba(185,167,255,.58),transparent_12rem),linear-gradient(145deg,#171120,#5d4a96_58%,#ffffff_100%)] transition duration-700 group-hover:scale-110" />
                  </div>

                  <div>
                    <p className="text-base leading-7 text-[#74677f]">{format.text}</p>
                    {format.inquiry ? (
                      <button
                        type="button"
                        onClick={() => setActiveInquiry(format.inquiry!)}
                        className="mt-7 rounded-full bg-[#14101d] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
                      >
                        {format.action}
                      </button>
                    ) : (
                      <Link
                        href={format.href ?? "#"}
                        target={format.href?.startsWith("http") ? "_blank" : undefined}
                        rel={format.href?.startsWith("http") ? "noreferrer" : undefined}
                        className="mt-7 inline-flex rounded-full bg-[#14101d] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
                      >
                        {format.action}
                      </Link>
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
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#171120] p-3 shadow-[0_32px_100px_rgba(29,18,45,0.18)]">
              <div className="aspect-[4/5] rounded-[2rem] bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,.5),transparent_12rem),linear-gradient(180deg,#f8f7ff,#b9a7ff_48%,#171120_100%)]" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase text-[#7a62b7]">founder / creative director</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
              Кристина — режиссер визуальных миров HERO LAB.
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#62556f]">
              Работает на стыке AI, storytelling, cinematic aesthetics и
              трансформации личности через визуальный язык. Ее подход соединяет
              режиссуру, эмоциональную драматургию и digital art direction.
            </p>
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
              <div className="h-full min-h-[430px] rounded-[2rem] bg-[radial-gradient(circle_at_40%_20%,rgba(255,255,255,.34),transparent_12rem),radial-gradient(circle_at_70%_60%,rgba(185,167,255,.4),transparent_18rem),linear-gradient(145deg,#171120,#5d4a96_62%,#05040a)]" />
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
