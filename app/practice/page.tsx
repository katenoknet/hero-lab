import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "fs";
import path from "path";
import { PracticeHero } from "@/components/practice-hero";

export const metadata: Metadata = {
  title: "Практика возвращения к себе",
  description:
    "Мягкая практика HERO LAB, чтобы вернуться к себе, услышать внутреннее состояние и выбрать бережный следующий шаг.",
  alternates: {
    canonical: "https://www.herolab.studio/practice"
  },
  openGraph: {
    title: "Практика возвращения к себе | HERO LAB",
    description:
      "Мягкое первое касание с методом HERO LAB: остановиться, услышать себя и выбрать бережный следующий шаг.",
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
    title: "Практика возвращения к себе | HERO LAB",
    description: "Короткая практика, чтобы остановиться и снова почувствовать себя.",
    images: ["/images/hero-lab-main.jpg"]
  }
};

const practice = {
  id: "return-to-self",
  title: "Практика возвращения к себе",
  type: "Видео",
  duration: "13 минут",
  state: "Когда хочется остановиться, выдохнуть и снова почувствовать контакт с собой",
  description:
    "Эта практика помогает вернуться в тело, услышать свое состояние и мягко собрать внимание вокруг того, что действительно важно сейчас.",
  videoSrc: "/videos/practice-return-to-self.mp4"
};

const benefits = [
  "вернуть внимание из шума к себе",
  "мягко почувствовать тело и опору",
  "прояснить свое состояние без давления",
  "выбрать спокойный следующий шаг"
];

const steps = [
  "Найди 5–10 минут тишины.",
  "Устройся так, чтобы телу было удобно.",
  "Включи видео и дай себе пройти практику без спешки.",
  "После завершения запиши одну фразу, ощущение или решение."
];

function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

export default function PracticePage() {
  const hasVideo = publicFileExists(practice.videoSrc);

  return (
    <div className="overflow-hidden bg-[#05040a] text-white">
      <PracticeHero hasVideo={hasVideo} practice={practice} benefits={benefits} steps={steps} />

      <section className="bg-[#fbfaff] py-16 text-[#14101d] sm:py-20">
        <div className="section-shell">
          <div className="relative overflow-hidden rounded-[2rem] border border-[#e6deee] bg-white p-8 shadow-[0_24px_90px_rgba(122,98,183,0.12)] sm:p-12 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(185,167,255,0.18),transparent_22rem)]" />
            <div className="relative">
              <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
                Хочешь разобрать это глубже?
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#62556f] sm:text-lg">
                Практика помогает вернуться к себе и услышать первый сигнал. На личной сессии “Путь героя” мы разбираем твою историю, карту, образ героя и следующий шаг — уже персонально.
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
