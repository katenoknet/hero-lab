import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JournalRelatedArticles } from "@/components/JournalRelatedArticles";

const articleUrl = "https://www.herolab.studio/journal/neyroseti-dlya-video";

export const metadata: Metadata = {
  title: "Нейросети для создания видео в 2026 году",
  description:
    "Как работают нейросети для генерации видео, какие задачи они решают и как выбрать AI-инструменты для своего проекта.",
  alternates: {
    canonical: articleUrl
  },
  openGraph: {
    type: "article",
    title: "Нейросети для создания видео в 2026 году | HERO LAB",
    description:
      "Как работают нейросети для генерации видео, какие задачи они решают и как выбрать AI-инструменты для своего проекта.",
    url: articleUrl,
    images: [
      {
        url: "/images/manifest-origin.jpg",
        width: 1280,
        height: 853,
        alt: "AI-инструменты для создания видео в HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Нейросети для создания видео в 2026 году | HERO LAB",
    description:
      "Как работают нейросети для генерации видео, какие задачи они решают и как выбрать AI-инструменты для своего проекта.",
    images: ["/images/manifest-origin.jpg"]
  }
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Нейросети для создания видео: почему одного инструмента недостаточно",
  description:
    "Как работают нейросети для генерации видео, какие задачи они решают и как выбрать AI-инструменты для своего проекта.",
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

export default function VideoAiToolsArticlePage() {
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
          Нейросети для создания видео: почему одного инструмента недостаточно
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-[#706c7d]">
          Как генеративные модели создают видео и почему режиссура остаётся важнее одного запроса.
        </p>
      </header>

      <div className="section-shell mt-10 sm:mt-14">
        <Image
          src="/images/manifest-origin.jpg"
          alt="Визуальный мир HERO LAB и нейросети для создания видео"
          width={1280}
          height={853}
          priority
          className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_rgba(117,104,232,0.18)]"
        />
      </div>

      <div className="section-shell mt-12 max-w-3xl sm:mt-16">
        <div className="space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">
          <p>Кажется, что создание видео с искусственным интеллектом должно выглядеть просто.</p>
          <p>Открываешь сервис. Пишешь запрос. Нажимаешь Generate.</p>
          <p>Через несколько минут получаешь фильм.</p>
          <p className="font-medium text-[#2a2635]">На практике всё сложнее.</p>
          <p>Генеративные модели действительно способны создавать впечатляющие сцены. Но отдельная сцена и законченная история — разные продукты.</p>
        </div>

        <Section title="Какие задачи решают видеонейросети">
          <p><strong className="font-semibold text-[#2a2635]">Text-to-video</strong> позволяет генерировать видео по текстовому описанию.</p>
          <p>Например, создать футуристический город, фантастический пейзаж или персонажа в определённом окружении.</p>
          <p><strong className="font-semibold text-[#2a2635]">Image-to-video</strong> добавляет движение к существующему изображению.</p>
          <p>Этот подход особенно полезен, когда важно сохранить заданную композицию или использовать конкретный визуальный образ.</p>
          <p><strong className="font-semibold text-[#2a2635]">AI-анимация персонажей</strong> помогает создавать короткие сцены с участием героев.</p>
          <p>Отдельные инструменты также применяются для работы со звуком, голосом, монтажом и улучшением качества изображения.</p>
        </Section>

        <Section title="Какие сервисы существуют">
          <p>Среди известных решений для генеративного видео — Runway, Kling, Google Veo и другие платформы.</p>
          <p>Они различаются по возможностям управления камерой, длительности генераций, работе с референсами и доступным тарифам.</p>
          <p>Функции и ограничения сервисов регулярно меняются, поэтому выбирать инструмент лучше под конкретную задачу, а не по универсальному рейтингу.</p>
        </Section>

        <Section title="Почему AI-видео иногда выглядит искусственно">
          <p>Основные сложности возникают с постоянством персонажа, движением, анатомией, мелкими объектами и последовательностью кадров.</p>
          <p>Например, нейросеть может создать красивую сцену с девушкой у окна.</p>
          <p>Но если попросить ту же девушку войти в соседнюю комнату, внешность и одежда могут измениться.</p>
          <p>Когда ролик состоит из нескольких сцен, подобные ошибки становятся заметнее.</p>
          <p>Поэтому в производстве важны подготовка референсов, контроль генераций и монтаж.</p>
        </Section>

        <Section title="Можно ли сделать профессиональный ролик без видеопродакшена">
          <p>В некоторых случаях AI-производство позволяет обойтись без физической съёмочной площадки.</p>
          <p>Но это не означает, что исчезает сама профессия режиссёра.</p>
          <p>По-прежнему нужно принимать решения:</p>
          <p>Что происходит в сцене? Почему камера движется именно так? Какой кадр должен быть следующим?</p>
          <p>Нейросети дают новые возможности визуального производства. А качество истории по-прежнему зависит от творческих решений.</p>
        </Section>

        <Section title="Когда лучше обратиться в AI-студию">
          <p>Если вам нужен один экспериментальный ролик, разумно попробовать инструменты самостоятельно.</p>
          <p>Если же видео создаётся для бизнеса, личного проекта или важного события, стоит учитывать время на сценарий, генерации, исправление ошибок и монтаж.</p>
          <p>В HERO LAB можно заказать как производство по готовому ТЗ, так и разработку персональной истории.</p>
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
              title: "Персональный фильм в подарок: когда воспоминания становятся историей",
              href: "/journal/film-v-podarok"
            }
          ]}
        />

        <div className="mt-14 rounded-[2rem] bg-[#171124] px-7 py-9 text-center text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.18em] text-[#c4bcff]">AI VIDEO STUDIO</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">Выберите формат AI-видеопроизводства</h2>
          <Link
            href="/pricing"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8b7cff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a396ff]"
          >
            Посмотреть стоимость AI-видеопроизводства →
          </Link>
        </div>
      </div>
    </article>
  );
}
