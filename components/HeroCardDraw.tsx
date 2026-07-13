"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type HeroCard = {
  name: string;
  archetype: string;
  message: string;
  question: string;
  practice: string;
  image: string;
};

const cardBackImage = "/cards/author-back.png";

const heroCards: HeroCard[] = [
  {
    name: "Автор",
    archetype: "Ты - автор своей истории",
    message:
      "Каждое твое решение - это новый кадр, каждый выбор - поворот сюжета, каждое действие - шаг к жизни твоей мечты.",
    question: "Что в твоей жизни приносит тебе радость, и ты готов выбирать это чаще?",
    practice: "Напиши новый сценарий и сделай первый шаг уже сегодня.",
    image: "/cards/author-front.png"
  }
];

function drawRandomCard(currentCard?: HeroCard | null) {
  if (heroCards.length === 1) {
    return heroCards[0];
  }

  let nextCard = heroCards[Math.floor(Math.random() * heroCards.length)];

  while (currentCard && nextCard.name === currentCard.name) {
    nextCard = heroCards[Math.floor(Math.random() * heroCards.length)];
  }

  return nextCard;
}

export function HeroCardDraw() {
  const [selectedCard, setSelectedCard] = useState<HeroCard | null>(null);
  const [drawCount, setDrawCount] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  function handleDraw() {
    setSelectedCard((currentCard) => {
      const nextCard = drawRandomCard(currentCard);
      trackEvent("hero_card_draw", {
        card_name: nextCard.name
      });
      return nextCard;
    });
    setDrawCount((currentCount) => currentCount + 1);
  }

  function handleImageError(cardName: string) {
    setFailedImages((currentImages) => ({
      ...currentImages,
      [cardName]: true
    }));
  }

  return (
    <div className="overflow-hidden bg-[#05040a] text-white">
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(185,167,255,0.26),transparent_24rem),radial-gradient(circle_at_18%_76%,rgba(91,68,160,0.22),transparent_24rem),linear-gradient(180deg,#05040a_0%,#120b1f_56%,#05040a_100%)]" />
        <div className="absolute inset-0 animate-cinema-pan opacity-35 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.08)_36%,transparent_62%)]" />
        <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,.45)_1px,transparent_1px)] [background-size:74px_74px]" />

        <div className="section-shell relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">
              HERO LAB card ritual
            </p>
            <h1 className="animate-fade-up-delay mt-5 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Вытяни карту героя
            </h1>
            <p className="animate-fade-up-delay-2 mx-auto mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              Закрой глаза на несколько секунд. Подумай о вопросе, который сейчас важен. Затем вытяни карту.
            </p>
          </div>

          <div className="mx-auto mt-12 grid w-full max-w-[760px] gap-8 min-[1200px]:max-w-[1440px] min-[1200px]:grid-cols-[minmax(360px,420px)_minmax(520px,620px)_minmax(340px,400px)] min-[1200px]:items-stretch">
            <div className="relative order-1 flex min-h-0 overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_32px_120px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:p-8 min-[1200px]:min-h-[560px]">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#b9a7ff]/18 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-8 h-56 w-56 rounded-full bg-[#6f5aa8]/22 blur-3xl" />

              <div className="relative flex h-full min-h-[420px] w-full flex-col justify-between min-[1200px]:min-h-0">
                <div>
                  <div className="relative mx-auto aspect-[1536/2752] w-36 overflow-hidden rounded-[1.3rem] shadow-[0_28px_90px_rgba(0,0,0,0.36),0_0_46px_rgba(199,184,255,0.28)] ring-1 ring-white/20">
                    <Image
                      src={cardBackImage}
                      alt="Рубашка карты HERO LAB"
                      fill
                      sizes="144px"
                      className="object-cover"
                      priority
                      unoptimized
                    />
                  </div>

                  <div className="mt-10 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white/42">
                      Перед выбором
                    </p>
                    <p className="mx-auto mt-4 max-w-sm text-base leading-7 text-white/68">
                      Сформулируй вопрос не как просьбу о прогнозе, а как приглашение увидеть следующий честный шаг.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDraw}
                  className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-4 text-base font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.22)] transition duration-500 hover:-translate-y-1 hover:bg-[#f4f1ff]"
                >
                  {selectedCard ? "Вытянуть еще одну карту" : "Вытянуть карту"}
                </button>
              </div>
            </div>

            {selectedCard ? (
              <>
                <section
                  key={`${selectedCard.name}-${drawCount}-text`}
                  className="animate-fade-up relative order-3 flex min-h-0 flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(244,241,255,0.88))] p-6 text-[#14101d] shadow-[0_28px_90px_rgba(0,0,0,0.22)] sm:p-10 min-[1200px]:order-2 min-[1200px]:min-h-[560px]"
                >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_12%,rgba(145,93,210,0.2),transparent_15rem),radial-gradient(circle_at_18%_78%,rgba(218,217,252,0.5),transparent_18rem)]" />
                    <div className="relative flex min-h-full flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7a62b7]">
                            карта героя
                          </p>
                          <h2 className="mt-4 text-[clamp(3rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-normal text-[#17121f]">
                            {selectedCard.name}
                          </h2>
                        </div>
                        <div className="kids-spark grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/70 bg-white/70 text-2xl shadow-[0_18px_52px_rgba(122,98,183,0.14)] backdrop-blur">
                          ✦
                        </div>
                      </div>

                      <p className="mt-5 max-w-xl text-xl font-semibold leading-8 text-[#4e405f]">
                        {selectedCard.archetype}
                      </p>

                      <div className="mt-8 rounded-[1.5rem] border border-[#e6deee] bg-white/62 p-5 shadow-[0_18px_58px_rgba(29,18,45,0.04)] backdrop-blur">
                        <p className="text-base leading-8 text-[#392c50]">{selectedCard.message}</p>
                      </div>

                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <CardPrompt title="Вопрос для отражения" text={selectedCard.question} />
                        <CardPrompt
                          title="Практика"
                          text={selectedCard.practice}
                          actionLabel="Начать практику"
                          onAction={() =>
                            trackEvent("practice_start", {
                              card_name: selectedCard.name
                            })
                          }
                        />
                      </div>

                      <div className="mt-auto pt-8">
                        <div className="rounded-[1.75rem] bg-[#1d122d] p-6 text-white shadow-[0_28px_90px_rgba(29,18,45,0.16)]">
                          <p className="text-2xl font-semibold leading-tight">
                            Хочешь разобрать свою карту глубже?
                          </p>
                          <Link
                            href="/hero-path"
                            onClick={() =>
                              trackEvent("cta_click", {
                                cta: "Записаться на личную сессию",
                                placement: "hero_card_result",
                                target: "/hero-path",
                                card_name: selectedCard.name
                              })
                            }
                            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#14101d] shadow-[0_14px_42px_rgba(29,18,45,0.18)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff]"
                          >
                            Записаться на личную сессию
                          </Link>
                        </div>
                      </div>
                    </div>
                </section>

                <CardImage
                  card={selectedCard}
                  hasError={Boolean(failedImages[selectedCard.name])}
                  onError={() => handleImageError(selectedCard.name)}
                />
              </>
            ) : (
                <div className="relative order-2 grid h-full min-h-[520px] place-items-center overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 text-center shadow-[0_32px_120px_rgba(0,0,0,0.24)] backdrop-blur-xl min-[1200px]:col-span-2">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(185,167,255,0.18),transparent_18rem)]" />
                  <div className="relative">
                    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/15 bg-white/8 text-4xl shadow-[0_0_40px_rgba(199,184,255,0.18)]">
                      ✦
                    </div>
                    <p className="mt-6 max-w-md text-lg leading-8 text-white/58">
                      Карта появится здесь после выбора. Она не отвечает за тебя, а помогает услышать свой внутренний сюжет.
                    </p>
                  </div>
                </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function CardImage({
  card,
  hasError,
  onError
}: {
  card: HeroCard;
  hasError: boolean;
  onError: () => void;
}) {
  return (
    <aside className="order-2 animate-fade-up-delay flex min-h-0 w-full flex-col items-center justify-center overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#141026]/55 p-7 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),0_28px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl min-[1200px]:order-3 min-[1200px]:min-h-[560px]">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#b9a7ff]">
        Визуальный образ
      </p>
      <div className="relative aspect-[941/1672] w-full max-w-[340px] overflow-hidden rounded-[1.9rem] bg-[radial-gradient(circle_at_top,rgba(180,160,255,.45),rgba(22,16,40,.95))] shadow-[0_34px_100px_rgba(110,80,255,0.38),0_0_60px_rgba(155,120,255,0.18)] ring-1 ring-white/20">
        {hasError ? (
          <CardImageFallback name={card.name} />
        ) : (
          <Image
            src={card.image}
            alt={`Карта героя - ${card.name}`}
            fill
            sizes="(min-width: 1200px) 340px, min(340px, 100vw)"
            className="object-cover"
            unoptimized
            onError={onError}
          />
        )}
      </div>
      <p className="mt-6 max-w-xs text-center text-sm leading-6 text-white/58">
        Образ карты помогает увидеть состояние не только словами, но и как сцену внутреннего фильма.
      </p>
    </aside>
  );
}

function CardImageFallback({ name }: { name: string }) {
  return (
    <div className="relative grid h-full place-items-center overflow-hidden text-center text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(255,255,255,.34),transparent_7rem),radial-gradient(circle_at_80%_70%,rgba(185,167,255,.28),transparent_10rem),linear-gradient(180deg,#1d122d,#07050d)]" />
      <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,.9)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="relative px-6">
        <div className="kids-spark mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 text-2xl shadow-[0_0_36px_rgba(199,184,255,.28)] backdrop-blur">
          ✦
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-white/58">
          Карта героя
        </p>
        <p className="mt-3 text-4xl font-semibold leading-none">{name}</p>
      </div>
    </div>
  );
}

function CardPrompt({
  title,
  text,
  actionLabel,
  onAction
}: {
  title: string;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rounded-[1.5rem] border border-[#e6deee] bg-white/58 p-5 shadow-[0_18px_58px_rgba(29,18,45,0.04)] backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{title}</p>
      <p className="mt-4 text-base leading-7 text-[#392c50]">{text}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex rounded-full border border-[#d8d2ec] bg-white/70 px-4 py-2 text-xs font-semibold text-[#1d122d] transition hover:-translate-y-0.5 hover:border-[#7a62b7]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
