import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JournalRelatedArticles } from "@/components/JournalRelatedArticles";

const articleUrl = "https://www.herolab.studio/journal/ai-video-na-zakaz";

export const metadata: Metadata = {
  title: "AI-видео на заказ: цены, этапы создания",
  description:
    "Сколько стоит AI-видео на заказ? Разбираем этапы производства, форматы и стоимость AI-роликов в HERO LAB — от 10 000 ₽.",
  alternates: {
    canonical: articleUrl
  },
  openGraph: {
    type: "article",
    title: "AI-видео на заказ: цены, этапы создания | HERO LAB",
    description:
      "Разбираем этапы производства, форматы и стоимость AI-роликов в HERO LAB — от 10 000 ₽.",
    url: articleUrl,
    images: [
      {
        url: "/images/manifest-origin.jpg",
        width: 1280,
        height: 853,
        alt: "AI-видео и визуальные истории HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AI-видео на заказ: цены, этапы создания | HERO LAB",
    description:
      "Разбираем этапы производства, форматы и стоимость AI-роликов в HERO LAB — от 10 000 ₽.",
    images: ["/images/manifest-origin.jpg"]
  }
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI-видео на заказ: сколько стоит и как создаётся ролик",
  description:
    "Сколько стоит AI-видео на заказ? Разбираем этапы производства, форматы и стоимость AI-роликов в HERO LAB — от 10 000 ₽.",
  image: "https://www.herolab.studio/images/manifest-origin.jpg",
  inLanguage: "ru-RU",
  mainEntityOfPage: articleUrl,
  author: {
    "@type": "Organization",
    name: "HERO LAB"
  },
  publisher: {
    "@type": "Organization",
    name: "HERO LAB",
    logo: {
      "@type": "ImageObject",
      url: "https://www.herolab.studio/favicon.svg"
    }
  }
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#15131e] sm:text-4xl">{title}</h2>
      <div className="mt-5 space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">{children}</div>
    </section>
  );
}

export default function AiVideoArticlePage() {
  return (
    <article className="bg-[#f8f7fc] pb-20 text-[#15131e] sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />

      <header className="section-shell pt-14 sm:pt-20">
        <Link href="/journal" className="text-sm font-semibold text-[#7568e8] transition hover:text-[#5e52ce]">
          ← HERO LAB JOURNAL
        </Link>
        <p className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-[#7568e8]">AI VIDEO STUDIO</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.7rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
          AI-видео на заказ: когда идея превращается в кино
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-[#706c7d]">
          Сколько стоит AI-видео на заказ и что происходит между первой мыслью и готовым роликом.
        </p>
      </header>

      <div className="section-shell mt-10 sm:mt-14">
        <Image
          src="/images/manifest-origin.jpg"
          alt="Визуальный мир HERO LAB для создания AI-видео"
          width={1280}
          height={853}
          priority
          className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_rgba(117,104,232,0.18)]"
        />
      </div>

      <div className="section-shell mt-12 max-w-3xl sm:mt-16">
        <div className="space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">
          <p>
            Ещё недавно, чтобы снять минутный кинематографичный ролик, требовались съёмочная команда, оборудование, актёры, локации и монтаж.
          </p>
          <p>Сегодня часть этих задач можно решить с помощью генеративного искусственного интеллекта.</p>
          <p className="font-medium text-[#2a2635]">
            Но есть нюанс: нейросеть умеет создавать изображения и движение. Историю за вас она не придумает.
          </p>
          <p>
            Именно поэтому AI-видео на заказ — это не просто генерация красивых кадров. Это работа с идеей, сценарием, визуальным стилем, движением и монтажом.
          </p>
        </div>

        <Section title="Что такое AI-видео">
          <p>AI-видео — ролик, при создании которого используются генеративные модели искусственного интеллекта.</p>
          <p>Нейросети могут помогать создавать персонажей, окружение, анимацию, отдельные сцены и визуальные эффекты.</p>
          <p>При этом финальный результат зависит не только от выбранной модели.</p>
          <p>Один и тот же инструмент может создать как случайный набор красивых кадров, так и визуально цельную историю.</p>
          <p className="font-medium text-[#2a2635]">Разница — в режиссуре.</p>
        </Section>

        <Section title="Как создаётся AI-ролик">
          <p>В HERO LAB работа начинается с определения задачи.</p>
          <p>Что зритель должен почувствовать? Какую мысль запомнить? Что должно произойти в кадре?</p>
          <p>Затем создаются визуальные сцены, анимация и монтаж.</p>
          <p>
            Если сценарий уже готов, можно сразу переходить к производству. Если есть только идея или личная история, потребуется дополнительная работа над драматургией.
          </p>
        </Section>

        <Section title="Сколько стоит создание AI-видео">
          <p>В HERO LAB доступны три формата:</p>
          <div className="space-y-4 pt-1">
            <div className="rounded-3xl border border-[#e3e1ff] bg-white p-6">
              <h3 className="text-xl font-semibold text-[#15131e]">AI-видео по готовому ТЗ — 10 000 ₽</h3>
              <p className="mt-3">Подойдёт, если у вас уже есть сценарий, структура или подробная идея. В стоимость входят AI-анимация, монтаж и 1–2 раунда правок. Продолжительность — до одной минуты.</p>
            </div>
            <div className="rounded-3xl border border-[#e3e1ff] bg-white p-6">
              <h3 className="text-xl font-semibold text-[#15131e]">Персональный AI-фильм — 28 000 ₽</h3>
              <p className="mt-3">Формат для тех, кому нужно не только видео, но и разработка истории: индивидуальный разбор, поиск героя, сценарий, раскадровка, анимация и монтаж. Продолжительность — до одной минуты.</p>
            </div>
            <div className="rounded-3xl border border-[#e3e1ff] bg-white p-6">
              <h3 className="text-xl font-semibold text-[#15131e]">Серия из пяти AI-видео — 120 000 ₽</h3>
              <p className="mt-3">Для проектов, которым нужна последовательная история, развивающаяся от ролика к ролику. Каждая серия — до одной минуты.</p>
            </div>
          </div>
        </Section>

        <Section title="Что выбрать">
          <p>Если у вас есть готовое техническое задание, нет необходимости оплачивать разработку истории с нуля.</p>
          <p>Если идея существует только в виде мыслей, фотографий и воспоминаний, лучше выбрать персональный формат.</p>
          <p>А если вы создаёте проект, в котором герои и визуальный мир должны развиваться на протяжении нескольких эпизодов, стоит рассмотреть серию.</p>
          <p className="font-medium text-[#2a2635]">Хорошее AI-видео начинается не с промпта. Оно начинается с ответа на вопрос: какую историю мы рассказываем?</p>
        </Section>

        <JournalRelatedArticles
          articles={[
            {
              category: "AI VIDEO STUDIO",
              title: "Нейросети для создания видео: почему одного инструмента недостаточно",
              href: "/journal/neyroseti-dlya-video"
            },
            {
              category: "PERSONAL STORIES",
              title: "Персональный фильм в подарок: когда воспоминания становятся историей",
              href: "/journal/film-v-podarok"
            }
          ]}
        />

        <div className="mt-14 rounded-[2rem] bg-[#171124] px-7 py-9 text-center text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.18em] text-[#c4bcff]">AI VIDEO STUDIO</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">Готовы превратить идею в визуальную историю?</h2>
          <Link
            href="/pricing"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8b7cff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a396ff]"
          >
            Выбрать формат AI-видео — от 10 000 ₽ →
          </Link>
        </div>
      </div>
    </article>
  );
}
