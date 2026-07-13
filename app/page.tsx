import type { Metadata } from "next";
import { HomeUniverse } from "@/components/HomeUniverse";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.herolab.studio"
  },
  openGraph: {
    title: "HERO LAB — творческая AI-лаборатория",
    description:
      "HERO LAB помогает детям, взрослым и командам создавать визуальные истории, бренды и проекты с помощью AI.",
    url: "https://www.herolab.studio",
    images: [
      {
        url: "/images/hero-lab-main.webp",
        width: 1200,
        height: 800,
        alt: "Кинематографичный AI-мир HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/hero-lab-main.webp"]
  }
};

export default function Home() {
  return <HomeUniverse />;
}
