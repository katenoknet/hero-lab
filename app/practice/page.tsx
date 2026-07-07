import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Практика героя: Зов",
  description:
    "Короткая аудио-практика HERO LAB для момента, когда старая глава подходит к завершению, а новый путь еще не оформлен.",
  alternates: {
    canonical: "https://www.herolab.studio/practice"
  },
  openGraph: {
    title: "Практика героя: Зов | HERO LAB",
    description:
      "Мягкое первое касание с методом HERO LAB: услышать внутренний импульс, сформулировать вопрос и выбрать первый шаг.",
    url: "https://www.herolab.studio/practice",
    images: [
      {
        url: "/images/hero-lab-main.jpg",
        width: 1200,
        height: 800,
        alt: "Кинематографичный AI-мир HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Практика героя: Зов | HERO LAB",
    description: "Короткая аудио-практика для начала новой главы.",
    images: ["/images/hero-lab-main.jpg"]
  }
};

const practice = {
  id: "zov",
  title: "Зов",
  type: "Аудио",
  duration: "5 минут",
  state: "Когда чувствуешь, что пора что-то менять, но пока не понимаешь что",
  description:
    "Эта практика помогает услышать внутренний импульс, сформулировать вопрос и заметить, какая новая глава уже зовет тебя.",
  result: [
    "сформулировать главный вопрос",
    "заметить повторяющийся внутренний импульс",
    "выбрать первый маленький шаг"
  ],
  mediaSrc: "/practices/zov-audio.mp3",
  image: "/practices/zov.jpg",
  cta: "Слушать практику"
};

const steps = [
  "Найди 5–10 минут тишины.",
  "Сформулируй вопрос, который сейчас важен.",
  "Включи практику в наушниках.",
  "После завершения запиши одну фразу, образ или решение."
];

function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

function PracticeVisual({ hasImage }: { hasImage: boolean }) {
  if (hasImage) {
    return (
      <Image
        src={practice.image}
        alt="Практика героя Зов — визуальный образ внутреннего импульса"
        width={1200}
        height={900}
        priority
        sizes="(min-width: 1024px) 44vw, 100vw"
        className="h-full min-h-[360px] w-full rounded-[2rem] object-cover"
      />
    );
  }

  return (
    <div className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_20%,rgba(199,184,255,.44),transparent_10rem),radial-gradient(circle_at_16%_78%,rgba(111,90,168,.46),transparent_16rem),linear-gradient(180deg,#21162f,#080611)] text-white">
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:52px_52px]" />
      <div className="absolute inset-0 animate-cinema-pan opacity-30 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.11)_38%,transparent_66%)]" />
      <div className="relative px-8 text-center">
        <div className="kids-spark mx-auto grid h-20 w-20 place-items-center rounded-[1.75rem] border border-white/18 bg-white/10 text-4xl shadow-[0_0_54px_rgba(199,184,255,.3)] backdrop-blur">
          ✦
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-[#c7b8ff]">HERO LAB practice</p>
        <p className="mt-4 text-5xl font-semibold leading-none">Зов</p>
      </div>
    </div>
  );
}

export default function PracticePage() {
  const hasImage = publicFileExists(practice.image);
  const hasAudio = publicFileExists(practice.mediaSrc);

  return (
    <div className="overflow-hidden bg-[#05040a] text-white">
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(185,167,255,0.26),transparent_25rem),radial-gradient(circle_at_18%_78%,rgba(91,68,160,0.24),transparent_24rem),linear-gradient(180deg,#05040a_0%,#120b1f_56%,#05040a_100%)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-35 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_36%,transparent_62%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:74px_74px]" />

        <div className="section-shell relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="animate-fade-up">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">
                HERO LAB practice
              </p>
              <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                Практика героя: Зов
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
                Короткая аудио-практика для момента, когда ты чувствуешь, что старая глава подходит к завершению, но новый путь еще не оформлен.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#practice"
                  data-track-event="practice_start"
                  data-track-payload={JSON.stringify({
                    practice_id: practice.id,
                    placement: "practice_hero"
                  })}
                  className="inline-flex justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.22)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
                >
                  Начать практику
                </a>
                <Link
                  href="/private"
                  data-track-event="cta_click"
                  data-track-payload={JSON.stringify({
                    cta: "Пройти личную сессию",
                    placement: "practice_hero",
                    target: "/private"
                  })}
                  className="inline-flex justify-center rounded-full border border-white/18 bg-white/8 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/14"
                >
                  Пройти личную сессию
                </Link>
              </div>
            </div>

            <div className="relative animate-fade-up-delay">
              <div className="absolute -inset-8 rounded-[3rem] bg-[#b9a7ff]/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-3 shadow-[0_34px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                <PracticeVisual hasImage={hasImage} />
              </div>
            </div>
          </div>

          <section id="practice" className="mt-16 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <aside className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_32px_120px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b9a7ff]/18 blur-3xl" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">
                  {practice.type} • {practice.duration}
                </p>
                <h2 className="mt-5 text-5xl font-semibold leading-none">{practice.title}</h2>
                <p className="mt-6 text-xl font-semibold leading-8 text-white/82">{practice.state}</p>
                <p className="mt-5 text-base leading-8 text-white/60">{practice.description}</p>
              </div>
            </aside>

            <article className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(244,241,255,0.9))] p-6 text-[#14101d] shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(145,93,210,0.2),transparent_15rem),radial-gradient(circle_at_18%_78%,rgba(218,217,252,0.5),transparent_18rem)]" />
              <div className="relative">
                {hasAudio ? (
                  <div className="rounded-[1.75rem] border border-[#e6deee] bg-white/72 p-5 shadow-[0_18px_58px_rgba(29,18,45,0.04)] backdrop-blur">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{practice.cta}</p>
                    <audio controls className="mt-5 w-full" src={practice.mediaSrc}>
                      Ваш браузер не поддерживает аудио-плеер.
                    </audio>
                  </div>
                ) : (
                  <div className="rounded-[1.75rem] border border-[#e6deee] bg-white/72 p-6 shadow-[0_18px_58px_rgba(29,18,45,0.04)] backdrop-blur">
                    <p className="text-lg font-semibold leading-7 text-[#17121f]">
                      Файл практики скоро появится. Пока ты можешь вытянуть карту героя или записаться на личную сессию.
                    </p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href="/hero-card"
                        className="inline-flex justify-center rounded-full border border-[#cfc3df] bg-white px-5 py-3 text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
                      >
                        Вытянуть карту героя
                      </Link>
                      <Link
                        href="/private"
                        className="inline-flex justify-center rounded-full bg-[#1d122d] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
                      >
                        Записаться на сессию
                      </Link>
                    </div>
                  </div>
                )}

                <div className="mt-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">
                    После практики ты сможешь
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                    {practice.result.map((item) => (
                      <li key={item} className="rounded-[1.35rem] border border-[#e6deee] bg-white/62 p-4 text-sm font-semibold leading-6 text-[#392c50]">
                        <span className="mb-3 grid h-8 w-8 place-items-center rounded-full bg-[#f4efff] text-[#8f72f2]">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/private"
                  data-track-event="cta_click"
                  data-track-payload={JSON.stringify({
                    cta: "Разобрать это глубже",
                    placement: "practice_card",
                    target: "/private"
                  })}
                  className="mt-8 inline-flex w-full justify-center rounded-full bg-[#1d122d] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43] sm:w-auto"
                >
                  Разобрать это глубже
                </Link>
              </div>
            </article>
          </section>
        </div>
      </section>

      <section className="bg-white py-16 text-[#14101d] sm:py-20">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">ритм</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">Как пройти практику</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article key={step} className="rounded-[1.75rem] border border-[#e6deee] bg-[#fbfaff] p-6 shadow-[0_18px_58px_rgba(29,18,45,0.04)]">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">0{index + 1}</p>
                <p className="mt-5 text-xl font-semibold leading-7 text-[#17121f]">{step}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbfaff] py-16 text-[#14101d] sm:py-20">
        <div className="section-shell">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#e6deee] bg-white p-8 shadow-[0_24px_90px_rgba(122,98,183,0.12)] sm:p-12 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(185,167,255,0.18),transparent_22rem)]" />
            <div className="relative">
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
                Хочешь разобрать свой Зов глубже?
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#62556f] sm:text-lg">
                Практика помогает услышать первый сигнал. На личной сессии “Путь героя” мы разбираем твою историю, карту, образ героя и следующий шаг — уже персонально.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/private"
                  data-track-event="cta_click"
                  data-track-payload={JSON.stringify({
                    cta: "Записаться на личную сессию",
                    placement: "practice_final",
                    target: "/private"
                  })}
                  className="inline-flex justify-center rounded-full bg-[#1d122d] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#2b1a43]"
                >
                  Записаться на личную сессию
                </Link>
                <Link
                  href="/hero-card"
                  className="inline-flex justify-center rounded-full border border-[#cfc3df] bg-white px-7 py-3 text-sm font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
                >
                  Вытянуть карту героя
                </Link>
              </div>
            </div>
            <div className="relative mt-10 hidden h-44 w-44 shrink-0 place-items-center rounded-[2rem] border border-[#e6deee] bg-[#fbfaff] text-6xl shadow-[0_18px_58px_rgba(29,18,45,0.06)] lg:grid">
              ✦
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
