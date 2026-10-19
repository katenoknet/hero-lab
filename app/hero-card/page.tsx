import type { Metadata } from "next";
import { HeroCardExperience } from "@/components/HeroCardExperience";

export const metadata: Metadata = {
  title: "Карта Героя",
  description:
    "Интерактивная страница HERO LAB: выберите карту интуитивно или доверьтесь случаю, чтобы открыть послание Героя.",
  alternates: {
    canonical: "https://www.herolab.studio/hero-card"
  },
  openGraph: {
    title: "Карта Героя | HERO LAB",
    description:
      "Сформулируй вопрос и выбери одну из 9 карт Героя: интуитивно или случайным образом.",
    url: "https://www.herolab.studio/hero-card",
    images: [
      {
        url: "/cards/author-back.jpg",
        width: 1536,
        height: 2752,
        alt: "Карта Героя HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/cards/author-back.jpg"]
  }
};

type HeroCardPageProps = {
  searchParams: Promise<{
    card?: string;
  }>;
};

export default async function HeroCardPage({ searchParams }: HeroCardPageProps) {
  const params = await searchParams;
  return <HeroCardExperience initialCardSlug={params.card} />;
}
