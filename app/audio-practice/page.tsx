import type { Metadata } from "next";
import { existsSync } from "fs";
import path from "path";
import { AudioPracticePlayer } from "@/components/audio-practice-player";

export const metadata: Metadata = {
  title: "Возвращение к себе — аудио практика",
  description:
    "Аудио-практика HERO LAB, чтобы остановиться, выдохнуть и снова почувствовать контакт с собой.",
  alternates: {
    canonical: "https://www.herolab.studio/audio-practice"
  },
  openGraph: {
    title: "Возвращение к себе — аудио практика | HERO LAB",
    description:
      "Мягкая аудио-практика для спокойного возвращения внимания к телу, дыханию и внутренней опоре.",
    url: "https://www.herolab.studio/audio-practice",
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
    title: "Возвращение к себе — аудио практика | HERO LAB",
    description: "Аудио-практика, чтобы остановиться и снова почувствовать себя.",
    images: ["/images/hero-lab-main.jpg"]
  }
};

const audioSrc = "/audio/return-to-self.mp3";

function publicFileExists(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

export default function AudioPracticePage() {
  const hasAudio = publicFileExists(audioSrc);

  return <AudioPracticePlayer audioSrc={hasAudio ? audioSrc : ""} />;
}
