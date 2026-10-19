import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JournalRelatedArticles } from "@/components/JournalRelatedArticles";

const articleUrl = "https://www.herolab.studio/journal/kak-vernutsya-k-sebe";

export const metadata: Metadata = {
  title: "Как успокоиться и вернуться к себе",
  description:
    "Что делать при эмоциональной перегрузке и потоке мыслей. Простые способы вернуть внимание в настоящий момент и бесплатная видеопрактика.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    title: "Как успокоиться и вернуться к себе | HERO LAB",
    description:
      "Простые способы вернуть внимание в настоящий момент и бесплатная видеопрактика HERO LAB.",
    url: articleUrl,
    images: [
      {
        url: "/images/manifest-origin.jpg",
        width: 1280,
        height: 853,
        alt: "Спокойное визуальное пространство HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Как успокоиться и вернуться к себе | HERO LAB",
    description:
      "Простые способы вернуть внимание в настоящий момент и бесплатная видеопрактика HERO LAB.",
    images: ["/images/manifest-origin.jpg"]
  }
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как вернуться к себе, когда в голове слишком много мыслей",
  description:
    "Что делать при эмоциональной перегрузке и потоке мыслей. Простые способы вернуть внимание в настоящий момент и бесплатная видеопрактика.",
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

export default function ReturnToSelfArticlePage() {
  return (
    <article className="bg-[#f8f7fc] pb-20 text-[#15131e] sm:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />

      <header className="section-shell pt-14 sm:pt-20">
        <Link href="/journal" className="text-sm font-semibold text-[#7568e8] transition hover:text-[#5e52ce]">
          ← HERO LAB JOURNAL
        </Link>
        <p className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-[#7568e8]">THE INNER WORLD</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.7rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
          Как вернуться к себе, когда в голове слишком много мыслей
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-[#706c7d]">
          Небольшая практика внимания, которая помогает заметить своё состояние в настоящем моменте.
        </p>
      </header>

      <div className="section-shell mt-10 sm:mt-14">
        <Image
          src="/images/manifest-origin.jpg"
          alt="Спокойное визуальное пространство для практики внимания HERO LAB"
          width={1280}
          height={853}
          priority
          className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_rgba(117,104,232,0.18)]"
        />
      </div>

      <div className="section-shell mt-12 max-w-3xl sm:mt-16">
        <div className="space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">
          <p>Нужно ответить на сообщение.</p>
          <p>Закончить работу.</p>
          <p>Принять решение.</p>
          <p>Не забыть про встречу.</p>
          <p>Подумать о будущем.</p>
          <p>И где-то между этими задачами становится трудно понять, как мы себя чувствуем прямо сейчас.</p>
          <p>Не потому, что перестали что-либо чувствовать.</p>
          <p>А потому, что внимание постоянно занято чем-то ещё.</p>
        </div>

        <Section title="Почему бывает трудно остановить мысли">
          <p>Когда человек испытывает стресс или тревогу, внимание нередко сосредоточивается на возможных угрозах, нерешённых задачах и неопределённости.</p>
          <p>Мы можем мысленно возвращаться к одним и тем же ситуациям или пытаться заранее предусмотреть все варианты развития событий.</p>
          <p>Однако постоянное обдумывание не всегда помогает найти решение.</p>
          <p>Иногда полезно на короткое время переключить внимание с мыслей на непосредственный опыт.</p>
        </Section>

        <Section title="Что значит «вернуться к себе»">
          <p>Это не научный диагноз и не специальное психологическое состояние.</p>
          <p>Так можно описать момент, когда человек снова замечает собственные ощущения, эмоции и потребности.</p>
          <p>Например, осознаёт, что устал.</p>
          <p>Замечает напряжение в плечах.</p>
          <p>Понимает, что давно не делал перерыв.</p>
          <p>Или просто обнаруживает, что несколько минут подряд думал о будущем, почти не замечая происходящего вокруг.</p>
        </Section>

        <Section title="Простое упражнение на внимание">
          <p>Попробуйте на несколько секунд отложить телефон.</p>
          <p>Обратите внимание на положение тела.</p>
          <p>Почувствуйте, на что опираются ноги или спина.</p>
          <p>Посмотрите вокруг и назовите несколько предметов, которые видите.</p>
          <p>Прислушайтесь к окружающим звукам.</p>
          <p>После этого спросите себя:</p>
          <p className="font-medium text-[#2a2635]">«Что я замечаю в своём состоянии прямо сейчас?»</p>
          <p>Необязательно пытаться немедленно расслабиться.</p>
          <p>Достаточно заметить происходящее.</p>
        </Section>

        <Section title="Почему не нужно заставлять себя успокаиваться">
          <p>Иногда стремление срочно избавиться от тревоги превращается в дополнительную задачу.</p>
          <p>Человек начинает оценивать каждое ощущение и переживать, что упражнение не работает.</p>
          <p>Практики внимания не обязаны вызывать мгновенное спокойствие.</p>
          <p>Они могут помогать переключить фокус внимания и лучше замечать текущее состояние, но реакция у каждого человека индивидуальна.</p>
        </Section>

        <Section title="Бесплатная практика HERO LAB">
          <p>В HERO LAB есть 13-минутная видеопрактика «Возвращение к себе».</p>
          <p>Она предлагает уделить время телесным ощущениям, вниманию и внутреннему состоянию.</p>
          <p>Практику можно пройти бесплатно, без регистрации.</p>
          <p className="rounded-2xl border border-[#e3e1ff] bg-white p-5 text-[#514d5e]">
            Если у вас выраженная или постоянная тревога, такие упражнения не заменяют профессиональную психологическую или медицинскую помощь.
          </p>
          <p className="font-medium text-[#2a2635]">Иногда следующий шаг становится понятнее, когда мы перестаём требовать от себя немедленного ответа.</p>
        </Section>

        <JournalRelatedArticles
          articles={[
            {
              category: "PERSONAL STORIES",
              title: "Персональный фильм в подарок: когда воспоминания становятся историей",
              href: "/journal/film-v-podarok"
            },
            {
              category: "AI VIDEO STUDIO",
              title: "Нейросети для создания видео: почему одного инструмента недостаточно",
              href: "/journal/neyroseti-dlya-video"
            }
          ]}
        />

        <div className="mt-14 rounded-[2rem] bg-[#171124] px-7 py-9 text-center text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.18em] text-[#c4bcff]">THE INNER WORLD</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">Выделите 13 минут для себя</h2>
          <Link
            href="/practice"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8b7cff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a396ff]"
          >
            Пройти бесплатную практику «Возвращение к себе» →
          </Link>
        </div>
      </div>
    </article>
  );
}
