import type { Metadata } from "next";
import "./globals.css";
import { CookieBanner } from "@/components/CookieBanner";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { CardPromptPopup } from "@/components/CardPromptPopup";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.herolab.studio/#organization",
      name: "HERO LAB",
      url: "https://www.herolab.studio",
      logo: "https://www.herolab.studio/favicon.svg",
      description: "Творческая AI-лаборатория для визуальных миров, детских проектов и авторских историй."
    },
    {
      "@type": "WebSite",
      "@id": "https://www.herolab.studio/#website",
      url: "https://www.herolab.studio",
      name: "HERO LAB",
      inLanguage: "ru-RU",
      publisher: { "@id": "https://www.herolab.studio/#organization" }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.herolab.studio"),
  title: {
    default: "HERO LAB — творческая AI-лаборатория",
    template: "%s | HERO LAB"
  },
  description:
    "HERO LAB помогает детям, взрослым и командам создавать визуальные истории, бренды и проекты с помощью AI.",
  keywords: [
    "HERO LAB",
    "AI studio",
    "AI storytelling",
    "AI видео",
    "детская AI лаборатория",
    "визуальные истории"
  ],
  robots: {
    index: true,
    follow: true
  },
  verification: {
    yandex: "69eef43dc1bac26c"
  },
  openGraph: {
    title: "HERO LAB — творческая AI-лаборатория",
    description:
      "HERO LAB помогает детям, взрослым и командам создавать визуальные истории, бренды и проекты с помощью AI.",
    url: "https://www.herolab.studio",
    siteName: "HERO LAB",
    locale: "ru_RU",
    type: "website",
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
    title: "HERO LAB — творческая AI-лаборатория",
    description:
      "HERO LAB помогает детям, взрослым и командам создавать визуальные истории, бренды и проекты с помощью AI.",
    images: ["/images/hero-lab-main.webp"]
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navigation />
        <main>{children}</main>
        <Footer />
        <CardPromptPopup />
        <CookieBanner />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
