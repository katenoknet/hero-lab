import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JournalRelatedArticles } from "@/components/JournalRelatedArticles";

const articleUrl = "https://www.herolab.studio/journal/put-geroya";

export const metadata: Metadata = {
  title: "Путь героя: что это такое и как работает",
  description:
    "Что такое путь героя, из каких этапов он состоит и как использовать структуру истории для осмысления личного опыта.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    title: "Путь героя: что это такое и как работает | HERO LAB",
    description:
      "Что такое путь героя, из каких этапов он состоит и как использовать структуру истории для осмысления личного опыта.",
    url: articleUrl,
    images: [
      { url: "/images/manifest-origin.jpg", width: 1280, height: 853, alt: "Путь героя в визуальном мире HERO LAB" }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Путь героя: что это такое и как работает | HERO LAB",
    description:
      "Что такое путь героя, из каких этапов он состоит и как использовать структуру истории для осмысления личного опыта.",
    images: ["/images/manifest-origin.jpg"]
  }
};

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Путь героя: почему собственную жизнь можно увидеть как историю",
  description:
    "Что такое путь героя, из каких этапов он состоит и как использовать структуру истории для осмысления личного опыта.",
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

export default function HeroPathArticlePage() {
  return (
    <article className="bg-[#f8f7fc] pb-20 text-[#15131e] sm:pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }} />

      <header className="section-shell pt-14 sm:pt-20">
        <Link href="/journal" className="text-sm font-semibold text-[#7568e8] transition hover:text-[#5e52ce]">
          ← HERO LAB JOURNAL
        </Link>
        <p className="mt-9 text-xs font-semibold uppercase tracking-[0.22em] text-[#7568e8]">PERSONAL STORIES</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.7rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
          Путь героя: почему собственную жизнь можно увидеть как историю
        </h1>
        <p className="mt-7 max-w-2xl text-xl leading-8 text-[#706c7d]">
          Как повествовательная структура помогает внимательнее посмотреть на прожитый опыт.
        </p>
      </header>

      <div className="section-shell mt-10 sm:mt-14">
        <Image
          src="/images/manifest-origin.jpg"
          alt="Путь героя в визуальном пространстве HERO LAB"
          width={1280}
          height={853}
          priority
          className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_rgba(117,104,232,0.18)]"
        />
      </div>

      <div className="section-shell mt-12 max-w-3xl sm:mt-16">
        <div className="space-y-5 text-[1.0625rem] leading-8 text-[#514d5e]">
          <p>Возможно, вы находитесь не в тупике. Возможно, это середина истории.</p>
          <p>В кино мы редко ожидаем, что у главного героя всё получится с первой попытки.</p>
          <p>Мы понимаем: впереди будут сложности, встречи, ошибки и неожиданные повороты.</p>
          <p>Но когда подобное происходит в собственной жизни, увидеть сюжет становится гораздо труднее.</p>
          <p>Кажется, что события не связаны между собой. Что решения были случайными. Что история вообще никуда не движется.</p>
          <p className="font-medium text-[#2a2635]">А что, если посмотреть на неё иначе?</p>
        </div>

        <Section title="Что такое путь героя">
          <p>Путь героя — это повествовательная модель, описывающая последовательность испытаний и изменений главного персонажа.</p>
          <p>Особую известность ей принесли работы исследователя мифологии Джозефа Кэмпбелла. В сценарном искусстве структура получила множество адаптаций.</p>
          <p>В классическом варианте герой покидает привычный мир, сталкивается с испытаниями, проходит через изменения и возвращается с новым опытом.</p>
          <p>Однако реальные человеческие истории не обязаны повторять эту схему.</p>
        </Section>

        <Section title="Почему мы узнаём себя в историях">
          <p>Повествовательная структура помогает устанавливать связи между событиями.</p>
          <p>Когда мы рассказываем о собственном опыте, нам приходится выбирать, что было важным, какие решения мы принимали и какие последствия они имели.</p>
          <p>Так личная история приобретает форму.</p>
          <p>Но это не означает, что каждое жизненное событие имеет заранее заданный смысл.</p>
          <p>Иногда история помогает увидеть закономерности. Иногда — обнаружить вопросы, на которые пока нет ответа.</p>
        </Section>

        <Section title="Как посмотреть на свой путь со стороны">
          <p>Попробуйте выбрать один период жизни и ответить на четыре вопроса.</p>
          <div className="space-y-5 rounded-[2rem] border border-[#e3e1ff] bg-white p-6 sm:p-8">
            <p><strong className="font-semibold text-[#2a2635]">Каким был мой привычный мир?</strong><br />Что казалось устойчивым и знакомым?</p>
            <p><strong className="font-semibold text-[#2a2635]">Что изменилось?</strong><br />Какое событие, решение или обстоятельство нарушило привычный порядок?</p>
            <p><strong className="font-semibold text-[#2a2635]">С какими препятствиями я столкнулся?</strong><br />Какие трудности оказались значимыми?</p>
            <p><strong className="font-semibold text-[#2a2635]">Что я понимаю об этом периоде сейчас?</strong><br />Какие выводы появились спустя время?</p>
          </div>
          <p>Это небольшое упражнение не требует немедленно делать позитивные выводы. Его задача — посмотреть на события последовательно.</p>
        </Section>

        <Section title="Как устроен «Путь героя» в HERO LAB">
          <p>В HERO LAB существует отдельное направление индивидуальной работы с личными историями.</p>
          <p>На навигационной сессии исследуется выбранный жизненный этап, его события, конфликты и взаимосвязи.</p>
          <p>Результатом становятся первые элементы персональной Карты Героя.</p>
          <p>В более продолжительной программе создаются визуальная карта, авторский портрет и PDF с выводами.</p>
          <p className="rounded-2xl border border-[#e3e1ff] bg-white p-5">Это творческий метод работы с повествованием и образами, а не психотерапия или медицинская помощь.</p>
        </Section>

        <Section title="Когда такая работа может быть интересна">
          <p>Когда хочется осмыслить значимый период.</p>
          <p>Когда собственная история кажется разрозненной.</p>
          <p>Когда возникает желание выразить её не только словами, но и визуальными образами.</p>
          <p className="font-medium text-[#2a2635]">Иногда новая глава начинается не с нового события, а с нового взгляда на уже прожитое.</p>
        </Section>

        <JournalRelatedArticles
          articles={[
            { category: "PERSONAL STORIES", title: "Персональный фильм в подарок: когда воспоминания становятся историей", href: "/journal/film-v-podarok" },
            { category: "THE INNER WORLD", title: "Как вернуться к себе, когда в голове слишком много мыслей", href: "/journal/kak-vernutsya-k-sebe" }
          ]}
        />

        <div className="mt-14 rounded-[2rem] bg-[#171124] px-7 py-9 text-center text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.18em] text-[#c4bcff]">PERSONAL STORIES</p>
          <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-[-0.04em]">Посмотрите на свою историю с новой стороны</h2>
          <Link href="/private" className="mt-7 inline-flex items-center justify-center rounded-full bg-[#8b7cff] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#a396ff]">
            Узнать о личной сессии «Путь героя» →
          </Link>
        </div>
      </div>
    </article>
  );
}
