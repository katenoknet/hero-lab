"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type AudioPracticePlayerProps = {
  audioSrc: string;
};

function formatTime(value: number) {
  if (!Number.isFinite(value)) {
    return "00:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

export function AudioPracticePlayer({ audioSrc }: AudioPracticePlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const bars = useMemo(
    () =>
      Array.from({ length: 96 }, (_, index) => {
        const wave = Math.sin(index * 0.42) * 18;
        const pulse = Math.sin(index * 0.17) * 10;
        return Math.max(12, Math.round(30 + wave + pulse));
      }),
    []
  );

  const progress = duration > 0 ? currentTime / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const markPlaying = () => setIsPlaying(true);
    const markPaused = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("play", markPlaying);
    audio.addEventListener("pause", markPaused);
    audio.addEventListener("ended", markPaused);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("play", markPlaying);
      audio.removeEventListener("pause", markPaused);
      audio.removeEventListener("ended", markPaused);
    };
  }, []);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
      return;
    }

    audio.pause();
  };

  const seekTo = (value: number) => {
    const audio = audioRef.current;
    if (!audio || duration <= 0) {
      return;
    }

    const nextTime = Math.min(Math.max(value, 0), duration);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const skipBy = (seconds: number) => {
    seekTo(currentTime + seconds);
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#05040a] px-4 py-8 text-white sm:px-6 sm:py-12 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_18%,rgba(185,167,255,0.26),transparent_22rem),radial-gradient(circle_at_20%_80%,rgba(91,68,160,0.26),transparent_26rem),linear-gradient(180deg,#05040a_0%,#120b1f_55%,#05040a_100%)]" />
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.38)_1px,transparent_1px)] [background-size:74px_74px]" />
      <div className="absolute inset-0 animate-cinema-pan opacity-30 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_36%,transparent_62%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-[#100b22]/86 p-5 shadow-[0_34px_120px_rgba(0,0,0,0.46)] ring-1 ring-[#b9a7ff]/12 backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_34%,rgba(244,203,255,0.28),transparent_18rem),radial-gradient(circle_at_28%_78%,rgba(117,104,232,0.24),transparent_18rem)]" />
          <div className="pointer-events-none absolute right-8 top-24 hidden h-80 w-80 rounded-full border border-white/10 bg-[radial-gradient(circle_at_45%_38%,rgba(255,255,255,0.72),rgba(218,217,252,0.22)_38%,transparent_67%)] blur-[1px] lg:block" />

          <div className="relative flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(145deg,#8f72f2,#5f39d8)] text-sm font-bold text-white shadow-[0_18px_45px_rgba(122,98,183,0.34)]">
                HL
              </span>
              <span className="text-lg font-bold tracking-[0.02em] sm:text-xl">HERO LAB</span>
            </Link>
            <Link
              href="/hero-path"
              className="hidden rounded-full bg-[#8f72f2] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_42px_rgba(122,98,183,0.34)] transition hover:-translate-y-0.5 hover:bg-[#9f84ff] sm:inline-flex"
            >
              Начать путь ✦
            </Link>
          </div>

          <div className="relative mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#b9a7ff]">сейчас играет</p>
              <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                Возвращение к себе
              </h1>
              <p className="mt-6 max-w-lg text-base leading-8 text-white/66 sm:text-lg">
                Аудио-практика, чтобы остановиться, выдохнуть и снова почувствовать контакт с собой.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["аудиопрактика", "13 минут", "без регистрации"].map((item) => (
                  <span key={item} className="rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-semibold text-white/74 backdrop-blur">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[250px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_70%_22%,rgba(255,215,246,0.28),transparent_11rem),linear-gradient(145deg,rgba(13,10,28,0.64),rgba(45,31,78,0.42))] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] sm:min-h-[280px]">
              <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,.42)_1px,transparent_1px)] [background-size:28px_28px]" />
              <div className="absolute -right-10 top-10 h-52 w-52 rounded-full bg-[radial-gradient(circle_at_42%_35%,rgba(255,255,255,0.9),rgba(218,217,252,0.34)_36%,rgba(185,167,255,0.08)_62%,transparent_64%)] shadow-[0_0_90px_rgba(199,184,255,0.28)] sm:right-8 sm:h-64 sm:w-64" />
              <div className="absolute bottom-12 left-8 h-28 w-28 rounded-full border border-[#b9a7ff]/30 bg-[#b9a7ff]/10 blur-[1px]" />
              <div className="absolute bottom-14 right-20 h-40 w-[1px] rotate-45 bg-[linear-gradient(180deg,transparent,#f4cbff,transparent)] shadow-[0_0_28px_rgba(244,203,255,0.7)]" />
              <div className="absolute bottom-10 right-32 h-24 w-[1px] rotate-[58deg] bg-[linear-gradient(180deg,transparent,#b9a7ff,transparent)] shadow-[0_0_24px_rgba(185,167,255,0.62)]" />
              <div className="relative flex h-full min-h-[232px] items-end">
                <p className="max-w-sm text-sm font-semibold leading-7 text-white/76">
                  Практика для спокойного возвращения внимания к телу, дыханию и внутренней опоре.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-10">
            <audio ref={audioRef} preload="metadata" src={audioSrc} />

            <div className="grid h-20 grid-cols-[repeat(96,minmax(1px,1fr))] items-center gap-[2px] overflow-hidden sm:h-24 sm:gap-1">
              {bars.map((height, index) => {
                const active = index / bars.length <= progress;
                return (
                  <button
                    key={`${height}-${index}`}
                    type="button"
                    onClick={() => seekTo((index / (bars.length - 1)) * duration)}
                    aria-label={`Перейти к фрагменту ${index + 1}`}
                    className={`rounded-full transition ${active ? "bg-[#b985ff]" : "bg-white/10"}`}
                    style={{ height }}
                  />
                );
              })}
            </div>

            <input
              type="range"
              min={0}
              max={duration || 0}
              step="0.1"
              value={currentTime}
              onChange={(event) => seekTo(Number(event.target.value))}
              aria-label="Прогресс аудио"
              className="mt-2 h-2 w-full cursor-pointer accent-[#8f72f2] opacity-0"
            />

            <div className="mt-1 flex justify-between text-sm font-semibold text-white/52">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>

            <div className="mt-7 grid grid-cols-[40px_44px_68px_44px_40px] items-center justify-center gap-2 text-[#c7b8ff] sm:mt-8 sm:grid-cols-5 sm:gap-4">
              <button
                type="button"
                onClick={() => seekTo(0)}
                aria-label="В начало"
                className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/0 transition hover:border-white/12 hover:bg-white/8 sm:h-12 sm:w-12"
              >
                <span className="text-2xl leading-none sm:text-3xl">|‹</span>
              </button>
              <button
                type="button"
                onClick={() => skipBy(-15)}
                aria-label="Назад на 15 секунд"
                className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/6 text-xs font-bold transition hover:bg-white/12 sm:h-12 sm:w-12 sm:text-sm"
              >
                15
              </button>
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Пауза" : "Слушать практику"}
                className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(145deg,#b985ff,#6a3df1)] text-3xl font-semibold text-white shadow-[0_0_58px_rgba(143,114,242,0.48)] transition hover:scale-105 sm:h-24 sm:w-24 sm:text-4xl"
              >
                {isPlaying ? "Ⅱ" : "▶"}
              </button>
              <button
                type="button"
                onClick={() => skipBy(15)}
                aria-label="Вперёд на 15 секунд"
                className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-white/12 bg-white/6 text-xs font-bold transition hover:bg-white/12 sm:h-12 sm:w-12 sm:text-sm"
              >
                15
              </button>
              <button
                type="button"
                onClick={() => seekTo(duration)}
                aria-label="В конец"
                className="mx-auto grid h-10 w-10 place-items-center rounded-full border border-white/0 transition hover:border-white/12 hover:bg-white/8 sm:h-12 sm:w-12"
              >
                <span className="text-2xl leading-none sm:text-3xl">›|</span>
              </button>
            </div>
          </div>

          <div className="relative mt-10 grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/6 p-4 backdrop-blur sm:grid-cols-[116px_1fr_auto] sm:items-center sm:p-5">
            <div className="grid aspect-square w-24 place-items-center rounded-[1.25rem] border border-white/12 bg-[radial-gradient(circle_at_50%_36%,rgba(255,255,255,0.64),rgba(185,167,255,0.22)_45%,rgba(12,9,28,0.72)_100%)] text-4xl shadow-[0_18px_52px_rgba(122,98,183,0.18)]">
              ✦
            </div>
            <p className="max-w-2xl text-base leading-8 text-white/70">
              Это практика о том, как перестать спорить с собой, замедлиться и вернуться в состояние, где внутри снова есть место для ясности.
            </p>
            <Link
              href="/private"
              className="inline-flex justify-center rounded-full border border-white/14 px-5 py-3 text-sm font-semibold text-white/74 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              Разобрать глубже
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
