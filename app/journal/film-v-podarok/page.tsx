import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JournalRelatedArticles } from "@/components/JournalRelatedArticles";

const articleUrl = "https://www.herolab.studio/journal/film-v-podarok";

export const metadata: Metadata = {
  title: "Персональный фильм в подарок: AI-видео на заказ",
  description:
    "Необычный персональный подарок — AI-фильм по фотографиям, воспоминаниям и истории человека. Как создать авторский фильм в подарок.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    title: "Персональный фильм в подарок: AI-видео на заказ | HERO LAB",
    description:
      "Необычный персональный подарок — AI-фильм по фотографиям, воспоминаниям и истории человека.",
    url: articleUrl,
    images: [
      {
        url: "/images/manifest-origin.jpg",
        width: 1280,
        height: 853,
        alt: "Персональная история в визуальном мире HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Персональный фильм в подарок: AI-видео на заказ | HERO LAB",
    description:
      "Необычный персональный подарок — AI-фильм по фотографиям, воспоминаниям и истории человека.",
    images: ["/images/manifest-origin.jpg"]
  }
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Персональный фильм в подарок: когда воспоминания становятся историей",
  description:
    "Необычный персональный подарок — AI-фильм по фотографиям, воспоминаниям и истории человека. Как создать авторский фильм в подарок.",
  image: "https://www.herolab.studio/images/manifest-origin.jpg",
  inLanguage: "ru-RU",
  mainEntityOfPage: articleUrl,
  author: { "@type": "Organization", name: "HERO LAB" },
  publisher: {
    "@type": "Organization",
    name: "HERO LAB",
    logo: { "@type": "ImageObject", url: "https://www.herolab.studio/favicon.svg" }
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

export default function GiftFilmArticlePage() {
  return (
    <article className="bg-[#f8f7fc] pb-20 text-[#15131e] sm:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />

      <header className="section-shell pt-14 sm:pt-20">
        <Link href="/journal" className="text-sm font-semibold text-[#7568e8] transition hover:text-[#5e52ce]">
          ← HERO LAB JOURNAL
        </Link>
        <p className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-[#7568e8]">PERSONAL STORIES</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.7rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
          Персональный фильм в подарок: когда воспоминания становятся историей
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-[#706c7d]">
          Необычный подарок, в котором человек становится главным героем своей истории.
        </p>
      </header>

      <div className="section-shell mt-10 sm:mt-14">
        <Image
          src="/images/manifest-origin.jpg"
          alt="Персональная история в кинематографичном визуальном мире HERO LAB"
          width={1280}
          height={853}
          priority
          className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_rgba(117,104,232,0.18)]"
        />
      </div>

      <div className="section-shell mt-12 max-w-3xl sm:mt-16">
        <div className="space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">
          <p>Можно подарить вещь.</p>
          <p>Можно подарить впечатление.</p>
          <p>А можно подарить человеку возможность увидеть собственную историю со стороны.</p>
          <p>Представьте: именинник включает видео и оказывается главным героем маленького фильма.</p>
          <p>Знакомые места превращаются в фантастические пространства. Воспоминания становятся сценами. А обычные события складываются в историю.</p>
        </div>

        <Section title="Что такое персональный AI-фильм в подарок">
          <p>Это короткое видео, созданное специально для конкретного человека.</p>
          <p>Основой могут стать фотографии, воспоминания, важные события или придуманный сюжет.</p>
          <p>Генеративные технологии позволяют создавать художественные сцены, которые не требуют реальной съёмки.</p>
          <p>Например, можно представить человека в образе путешественника, исследователя или персонажа сказочного мира.</p>
        </Section>

        <Section title="Кому можно подарить такой фильм">
          <p><strong className="font-semibold text-[#2a2635]">Партнёру.</strong> История знакомства, совместных приключений или важных событий.</p>
          <p><strong className="font-semibold text-[#2a2635]">Родителям.</strong> Семейная история, рассказанная через воспоминания и символические сцены.</p>
          <p><strong className="font-semibold text-[#2a2635]">Другу.</strong> Небольшое приключение, в котором главный герой узнаваем и характерен.</p>
          <p><strong className="font-semibold text-[#2a2635]">Себе.</strong> Иногда собственную историю тоже хочется сохранить в необычной форме.</p>
        </Section>

        <Section title="Как подготовить материалы">
          <p>Для начала вспомните три-пять значимых событий, которые связывают вас с человеком.</p>
          <p>Подумайте, каким вы хотите сделать фильм: трогательным, весёлым, вдохновляющим или фантастическим.</p>
          <p>Подберите фотографии и визуальные референсы.</p>
          <p>Необязательно заранее придумывать каждую сцену. В индивидуальном формате HERO LAB предусмотрена работа над сценарием.</p>
        </Section>

        <Section title="Что учитывать перед заказом">
          <p>Персональный фильм требует согласования идеи и визуального направления.</p>
          <p>Поэтому лучше обсудить проект заранее, особенно если видео предназначено для конкретной даты.</p>
          <p>Также стоит учитывать согласие людей, чьи изображения планируется использовать.</p>
        </Section>

        <Section title="Сколько стоит персональный фильм">
          <p>В HERO LAB персональный AI-фильм продолжительностью до одной минуты стоит 28 000 ₽.</p>
          <p>В стоимость входит разработка истории и сценария, создание раскадровки, AI-анимация и монтаж.</p>
          <p className="font-medium text-[#2a2635]">Самый личный подарок — тот, в котором человек узнаёт себя.</p>
        </Section>

        <JournalRelatedArticles
          articles={[
            {
              category: "AI VIDEO STUDIO",
              title: "AI-видео на заказ: сколько стоит и как создаётся ролик",
              href: "/journal/ai-video-na-zakaz"
            },
            {
              category: "PERSONAL STORIES",
              title: "Путь героя: почему собственную жизнь можно увидеть как историю",
              href: "/journal/put-geroya"
            }
          ]}
        />

        <div className="mt-14 rounded-[2rem] bg-[#171124] px-7 py-9 text-center text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.18em] text-[#c4bcff]">PERSONAL STORIES</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">Подарите историю, которую хочется сохранить</h2>
          <Link
            href="/pricing"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8b7cff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a396ff]"
          >
            Заказать персональный AI-фильм в подарок →
          </Link>
        </div>
      </div>
    </article>
  );
}
