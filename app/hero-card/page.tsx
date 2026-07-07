import type { Metadata } from "next";
import { HeroCardDraw } from "@/components/HeroCardDraw";

export const metadata: Metadata = {
  title: "Карта героя",
  description:
    "Интерактивная карта HERO LAB: вытяните карту героя, получите архетип, вопрос для отражения и маленькую практику.",
  alternates: {
    canonical: "https://www.herolab.studio/hero-card"
  },
  openGraph: {
    title: "Вытяни карту героя | HERO LAB",
    description:
      "Закрой глаза, подумай о важном вопросе и вытяни карту героя для нового внутреннего сюжета.",
    url: "https://www.herolab.studio/hero-card",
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
    images: ["/images/hero-lab-main.jpg"]
  }
};

export default function HeroCardPage() {
  return <HeroCardDraw />;
}
