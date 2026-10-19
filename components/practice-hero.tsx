"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type PracticeHeroProps = {
  hasVideo: boolean;
  practice: {
    id: string;
    title: string;
    duration: string;
    state: string;
    description: string;
    videoSrc: string;
  };
  benefits: string[];
  steps: string[];
};

export function PracticeHero({ hasVideo, practice, benefits, steps }: PracticeHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoShellRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startPractice = () => {
    videoShellRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

    const video = videoRef.current;
    if (!video) {
      return;
    }

    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => setIsPlaying(false));
    }
  };

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-16 sm:pb-14 sm:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(185,167,255,0.26),transparent_25rem),radial-gradient(circle_at_18%_78%,rgba(91,68,160,0.24),transparent_24rem),linear-gradient(180deg,#05040a_0%,#120b1f_56%,#05040a_100%)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-35 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_36%,transparent_62%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:74px_74px]" />

        <div className="section-shell relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="animate-fade-up">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">
                HERO LAB practice
              </p>
              <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                {practice.title}
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-white/68 sm:text-lg">
                Мягкая видео-практика для момента, когда хочется остановиться, выдохнуть и снова почувствовать контакт с собой.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {[practice.duration, "без регистрации", "можно проходить в любое время"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/14 bg-white/8 px-4 py-2 text-xs font-semibold text-white/76 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={startPractice}
                  data-track-event="practice_start"
                  data-track-payload={JSON.stringify({
                    practice_id: practice.id,
                    placement: "practice_hero"
                  })}
                  className="inline-flex w-full justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.22)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff] sm:w-auto"
                >
                  Начать практику
                </button>
                <Link
                  href="/private"
                  data-track-event="cta_click"
                  data-track-payload={JSON.stringify({
                    cta: "Пройти личную сессию",
                    placement: "practice_hero",
                    target: "/private"
                  })}
                  className="inline-flex w-full justify-center rounded-full border border-white/18 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white/78 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  Пройти личную сессию
                </Link>
              </div>
            </div>

            <div ref={videoShellRef} id="practice-video" className="relative animate-fade-up-delay scroll-mt-24">
              <div className="absolute -inset-7 rounded-[2.75rem] bg-[#b9a7ff]/18 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/14 bg-[#171020]/72 p-3 shadow-[0_34px_120px_rgba(0,0,0,0.36)] ring-1 ring-[#b9a7ff]/12 backdrop-blur-xl sm:p-4">
                {hasVideo ? (
                  <div className="relative">
                    <video
                      ref={videoRef}
                      controls={isPlaying}
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="aspect-video w-full rounded-[1.35rem] bg-[#080611] object-cover"
                      src={practice.videoSrc}
                    >
                      Ваш браузер не поддерживает видео-плеер.
                    </video>
                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={startPractice}
                        aria-label="Начать практику"
                        className="absolute inset-0 grid place-items-center rounded-[1.35rem] bg-[#080611]/24 text-white transition hover:bg-[#080611]/10"
                      >
                        <span className="grid h-20 w-20 place-items-center rounded-full border border-white/24 bg-white/18 shadow-[0_0_54px_rgba(199,184,255,0.34)] backdrop-blur-xl transition hover:scale-105 sm:h-24 sm:w-24">
                          <span className="ml-1 h-0 w-0 border-y-[13px] border-l-[20px] border-y-transparent border-l-white sm:border-y-[16px] sm:border-l-[25px]" />
                        </span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="rounded-[1.35rem] border border-white/12 bg-white/8 p-6 text-white shadow-[0_18px_58px_rgba(29,18,45,0.12)] backdrop-blur">
                    <p className="text-lg font-semibold leading-7">
                      Видео практики скоро появится. Пока ты можешь вытянуть карту героя или записаться на личную сессию.
                    </p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href="/hero-card"
                        className="inline-flex justify-center rounded-full border border-white/18 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/14"
                      >
                        Вытянуть карту героя
                      </Link>
                      <Link
                        href="/private"
                        className="inline-flex justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
                      >
                        Записаться на сессию
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#05040a] pb-14 text-white sm:pb-16">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_24px_90px_rgba(0,0,0,0.22)] backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#b9a7ff]/16 blur-3xl" />
              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#b9a7ff]">
                  Что даст эта практика
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {benefits.map((item) => (
                    <li key={item} className="rounded-[1.1rem] border border-white/10 bg-white/7 px-4 py-3 text-sm font-semibold leading-6 text-white/78">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="rounded-[2rem] border border-white/10 bg-[#171020]/62 p-6 shadow-[0_24px_90px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#b9a7ff]">ритм</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">Как пройти практику</h2>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {steps.map((step, index) => (
                  <div key={step} className="rounded-[1.1rem] border border-white/10 bg-white/7 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b9a7ff]">0{index + 1}</p>
                    <p className="mt-3 text-base font-semibold leading-7 text-white/82">{step}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
