import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "HERO LAB JOURNAL — журнал о визуальных историях и AI",
  description:
    "HERO LAB JOURNAL — статьи о визуальном сторителлинге, AI-инструментах, творчестве и пути героя.",
  alternates: {
    canonical: "https://www.herolab.studio/journal"
  },
  openGraph: {
    title: "HERO LAB JOURNAL",
    description: "Журнал о визуальных историях, AI-инструментах, творчестве и пути героя.",
    url: "https://www.herolab.studio/journal",
    images: [
      {
        url: "/images/manifest-origin.jpg",
        width: 1280,
        height: 853,
        alt: "Визуальный мир HERO LAB"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/manifest-origin.jpg"]
  }
};

const topics = ["AI и творчество", "Визуальный сторителлинг", "Путь героя", "Детские проекты"];

export default function JournalPage() {
  return (
    <div className="bg-[#f8f7fc] text-[#15131e]">
      <section className="section-shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7568e8]">HERO LAB JOURNAL</p>
          <h1 className="mt-5 max-w-3xl text-[clamp(3rem,6vw,5.7rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-[#15131e]">
            Истории, из которых рождаются новые миры.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#706c7d]">
            Здесь мы будем говорить об AI, визуальном языке, творчестве и пути героя — без сложных слов, но с идеями, которые хочется унести с собой.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {topics.map((topic) => (
              <span key={topic} className="rounded-full border border-[#dad9fc] bg-white px-4 py-2 text-sm font-medium text-[#5e52ce]">
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-white bg-[#efedff] shadow-[0_28px_80px_rgba(117,104,232,0.18)]">
          <Image
            src="/images/manifest-origin.jpg"
            alt="Пространство для историй HERO LAB JOURNAL"
            width={1280}
            height={853}
            priority
            className="aspect-[4/3] h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(9,8,18,0.72))]" />
          <p className="absolute bottom-6 left-6 right-6 text-xl font-semibold leading-tight text-white sm:text-2xl">
            Новые материалы уже в журнале.
          </p>
        </div>
      </section>

      <section className="border-y border-[#e8e8e8] bg-white">
        <div className="section-shell py-14 sm:py-16">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#7568e8]">Новые материалы</p>
          <div className="mx-auto mt-6 grid max-w-5xl gap-5 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-[#e3e1ff] bg-[#f8f7fc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7568e8]">AI VIDEO STUDIO</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">
                AI-видео на заказ: сколько стоит и как создаётся ролик
              </h2>
              <p className="mt-5 leading-7 text-[#706c7d]">
                Разбираем этапы производства, форматы и стоимость AI-роликов в HERO LAB — от 10 000 ₽.
              </p>
              <Link
                href="/journal/ai-video-na-zakaz"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#7568e8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5e52ce]"
              >
                Читать статью
              </Link>
            </article>

            <article className="rounded-[2rem] border border-[#e3e1ff] bg-[#f8f7fc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7568e8]">AI VIDEO STUDIO</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">
                Нейросети для создания видео: почему одного инструмента недостаточно
              </h2>
              <p className="mt-5 leading-7 text-[#706c7d]">
                Как работают видеонейросети, какие задачи они решают и как выбрать AI-инструменты для проекта.
              </p>
              <Link
                href="/journal/neyroseti-dlya-video"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#7568e8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5e52ce]"
              >
                Читать статью
              </Link>
            </article>

            <article className="rounded-[2rem] border border-[#e3e1ff] bg-[#f8f7fc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7568e8]">PERSONAL STORIES</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">
                Персональный фильм в подарок: когда воспоминания становятся историей
              </h2>
              <p className="mt-5 leading-7 text-[#706c7d]">
                Как создать авторский AI-фильм по фотографиям, воспоминаниям и истории близкого человека.
              </p>
              <Link
                href="/journal/film-v-podarok"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#7568e8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5e52ce]"
              >
                Читать статью
              </Link>
            </article>

            <article className="rounded-[2rem] border border-[#e3e1ff] bg-[#f8f7fc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7568e8]">THE INNER WORLD</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">
                Как вернуться к себе, когда в голове слишком много мыслей
              </h2>
              <p className="mt-5 leading-7 text-[#706c7d]">
                Простые способы вернуть внимание в настоящий момент и бесплатная видеопрактика HERO LAB.
              </p>
              <Link
                href="/journal/kak-vernutsya-k-sebe"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#7568e8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5e52ce]"
              >
                Читать статью
              </Link>
            </article>

            <article className="rounded-[2rem] border border-[#e3e1ff] bg-[#f8f7fc] p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7568e8]">PERSONAL STORIES</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em]">
                Путь героя: почему собственную жизнь можно увидеть как историю
              </h2>
              <p className="mt-5 leading-7 text-[#706c7d]">
                Как структура истории помогает осмыслить личный опыт и увидеть связи между событиями.
              </p>
              <Link
                href="/journal/put-geroya"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-[#7568e8] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#5e52ce]"
              >
                Читать статью
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
