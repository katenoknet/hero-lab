import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Политика конфиденциальности HERO LAB STUDIO.",
  alternates: {
    canonical: "https://www.herolab.studio/privacy"
  }
};

const sections = [
  {
    title: "1. Какие данные мы собираем",
    intro: "При использовании сайта мы можем собирать следующие данные:",
    items: [
      "имя",
      "номер телефона",
      "Telegram / WhatsApp",
      "адрес электронной почты",
      "имя и возраст ребенка",
      "комментарии, оставленные в формах сайта",
      "технические данные: IP-адрес, cookie-файлы, тип устройства, браузер, данные аналитики и посещений сайта"
    ]
  },
  {
    title: "2. Для чего мы используем данные",
    intro: "Персональные данные используются для:",
    items: [
      "обработки заявок",
      "связи с пользователем",
      "подтверждения участия в программах HERO LAB STUDIO",
      "предоставления информации об услугах и мероприятиях",
      "улучшения работы сайта",
      "аналитики пользовательского опыта",
      "соблюдения требований законодательства РФ"
    ]
  },
  {
    title: "3. Правовые основания обработки данных",
    text:
      "Обработка персональных данных осуществляется в соответствии с Федеральным законом РФ №152-ФЗ «О персональных данных» и иными нормативными актами Российской Федерации. Пользователь предоставляет данные добровольно через формы сайта."
  },
  {
    title: "4. Хранение и защита данных",
    intro:
      "Мы принимаем необходимые организационные и технические меры для защиты персональных данных от:",
    items: ["утраты", "неправомерного доступа", "изменения", "распространения", "уничтожения"],
    outro: "Доступ к данным имеют только уполномоченные лица."
  },
  {
    title: "5. Передача данных третьим лицам",
    intro:
      "Мы не продаем и не передаем персональные данные третьим лицам, за исключением случаев:",
    items: [
      "предусмотренных законодательством РФ",
      "необходимых для работы сайта и сервисов аналитики",
      "когда пользователь дал отдельное согласие"
    ]
  },
  {
    title: "6. Использование cookie",
    intro: "Сайт использует cookie-файлы для:",
    items: ["корректной работы сайта", "аналитики посещаемости", "улучшения пользовательского опыта"],
    outro: "Продолжая использовать сайт, пользователь соглашается на использование cookie."
  },
  {
    title: "7. Права пользователя",
    intro: "Пользователь имеет право:",
    items: [
      "запросить информацию о своих данных",
      "потребовать изменение или удаление данных",
      "отозвать согласие на обработку персональных данных"
    ],
    outro: "Для этого можно связаться с нами через контакты, указанные на сайте."
  },
  {
    title: "8. Контакты",
    text:
      "По вопросам обработки персональных данных: HERO LAB STUDIO. Telegram: @HeroLab_studio. Email: hello@herolab.studio."
  },
  {
    title: "9. Изменения политики",
    text:
      "Мы можем обновлять настоящую Политику конфиденциальности. Актуальная версия всегда размещается на сайте HERO LAB STUDIO."
  }
];

export default function PrivacyPage() {
  return (
    <section className="bg-white py-20">
      <div className="section-shell max-w-4xl">
        <p className="text-sm font-semibold uppercase text-[#7a62b7]">HERO LAB STUDIO</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#1d122d] sm:text-5xl">
          Политика конфиденциальности
        </h1>
        <p className="mt-4 text-base leading-7 text-[#74677f]">Дата публикации: 14.05.2026</p>

        <div className="mt-10 rounded-[2rem] border border-[#eeeaf7] bg-[#fbfaff] p-6 sm:p-8">
          <p className="text-lg leading-8 text-[#4e405f]">
            Настоящая Политика конфиденциальности определяет порядок обработки и
            защиты персональных данных пользователей сайта HERO LAB STUDIO (далее —
            «Сайт»).
          </p>
          <p className="mt-4 text-lg leading-8 text-[#4e405f]">
            Используя Сайт, пользователь подтверждает согласие с настоящей Политикой
            конфиденциальности.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <article key={section.title} className="border-t border-[#eeeaf7] pt-8">
              <h2 className="text-2xl font-semibold leading-tight text-[#1d122d]">{section.title}</h2>
              {"text" in section && section.text && (
                <p className="mt-4 text-base leading-8 text-[#74677f]">{section.text}</p>
              )}
              {"intro" in section && section.intro && (
                <p className="mt-4 text-base leading-8 text-[#74677f]">{section.intro}</p>
              )}
              {"items" in section && section.items && (
                <ul className="mt-4 space-y-2 text-base leading-7 text-[#74677f]">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7a62b7]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {"outro" in section && section.outro && (
                <p className="mt-4 text-base leading-8 text-[#74677f]">{section.outro}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
