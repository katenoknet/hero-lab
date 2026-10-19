"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, type KeyboardEvent, type PointerEvent, useEffect, useMemo, useState } from "react";
import { heroCards, type HeroCard } from "@/data/heroCards";

type CardMode = "intuitive" | "random";
type RevealView = "artwork" | "meaning";

const viewedSessionKey = "hero_lab_viewed_cards";
const savedCardsKey = "hero_lab_saved_cards";

export function HeroCardExperience({ initialCardSlug }: { initialCardSlug?: string }) {
  const initialCard = heroCards.find((card) => card.slug === initialCardSlug) ?? null;
  const [mode, setMode] = useState<CardMode | null>(initialCard ? "intuitive" : null);
  const [selectedCard, setSelectedCard] = useState<HeroCard | null>(initialCard);
  const [view, setView] = useState<RevealView>("artwork");
  const [isChoosing, setIsChoosing] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function handleModeSelect(nextMode: CardMode) {
    setMode(nextMode);
    window.setTimeout(() => {
      document.getElementById(nextMode === "random" ? "random-picker" : "intuitive-picker")?.scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
    }, 80);
  }

  function updateSelectedCard(card: HeroCard, nextMode: CardMode) {
    setSelectedCard(card);
    setMode(nextMode);
    setView("artwork");
    window.history.replaceState(null, "", `/hero-card?card=${card.slug}`);
    window.setTimeout(() => {
      document.getElementById("hero-card-result")?.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 120);
  }

  function handleIntuitivePick(card: HeroCard) {
    if (isChoosing) return;

    setIsChoosing(true);
    window.setTimeout(() => {
      updateSelectedCard(card, "intuitive");
      setIsChoosing(false);
    }, 720);
  }

  function drawRandomCard() {
    if (isShuffling) return;

    setIsShuffling(true);
    window.setTimeout(() => {
      const nextCard = getRandomCardWithoutRepeat();
      updateSelectedCard(nextCard, "random");
      setIsShuffling(false);
    }, 1250);
  }

  function resetDraw() {
    setSelectedCard(null);
    setView("artwork");
    window.history.replaceState(null, "", "/hero-card");
    window.setTimeout(() => {
      document.getElementById(mode === "random" ? "random-picker" : "intuitive-picker")?.scrollIntoView({
        block: "start",
        behavior: "smooth"
      });
    }, 80);
  }

  function showToast(message: string) {
    setToast(message);
  }

  function markImageFailed(card: HeroCard) {
    setFailedImages((current) => ({ ...current, [card.slug]: true }));
  }

  return (
    <main className="relative overflow-hidden bg-[#05040a] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(185,167,255,0.26),transparent_26rem),radial-gradient(circle_at_14%_38%,rgba(117,104,232,0.18),transparent_28rem),radial-gradient(circle_at_88%_72%,rgba(209,174,104,0.12),transparent_24rem),linear-gradient(180deg,#05040a_0%,#120b1f_52%,#05040a_100%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,.68)_1px,transparent_1px)] [background-size:82px_82px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] animate-cinema-pan opacity-25 [background:linear-gradient(115deg,transparent_0%,rgba(255,255,255,.09)_36%,transparent_62%)]" />

      <div className="section-shell relative z-10 py-14 sm:py-20 lg:py-24">
        <IntroSection onModeSelect={handleModeSelect} />

        <section className="mt-12" aria-live="polite">
          {mode === "intuitive" && !selectedCard ? (
            <IntuitiveCardPicker
              activeIndex={activeIndex}
              failedImages={failedImages}
              isChoosing={isChoosing}
              onActiveIndexChange={setActiveIndex}
              onImageError={markImageFailed}
              onPick={handleIntuitivePick}
            />
          ) : null}

          {mode === "random" && !selectedCard ? (
            <RandomCardPicker isShuffling={isShuffling} onDraw={drawRandomCard} />
          ) : null}

          {selectedCard ? (
            <CardReveal
              card={selectedCard}
              failed={Boolean(failedImages[selectedCard.slug])}
              mode={mode}
              view={view}
              onImageError={() => markImageFailed(selectedCard)}
              onReset={resetDraw}
              onToast={showToast}
              onViewChange={setView}
            />
          ) : null}
        </section>
      </div>

      <div
        className={`fixed bottom-5 left-1/2 z-[70] min-h-11 -translate-x-1/2 rounded-full border border-white/15 bg-[#171020]/90 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(0,0,0,0.34)] backdrop-blur transition ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </div>
    </main>
  );
}

function IntroSection({ onModeSelect }: { onModeSelect: (mode: CardMode) => void }) {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-12rem)] max-w-4xl flex-col items-center justify-center text-center">
      <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.24em] text-[#d8c28d]">
        Карта Героя
      </p>
      <h1 className="animate-fade-up-delay mt-5 text-[clamp(1.65rem,6.8vw,4.75rem)] font-semibold leading-[0.98] tracking-normal">
        <span className="block whitespace-nowrap">Какую историю</span>
        <span className="block whitespace-nowrap">рассказывает твой Герой</span>
        <span className="block whitespace-nowrap">сегодня?</span>
      </h1>
      <p className="animate-fade-up-delay-2 mx-auto mt-7 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
        Сформулируй вопрос. Не ищи прогноз - позволь карте подсветить твой следующий честный шаг.
      </p>
      <ModeSelector onModeSelect={onModeSelect} />
      <p className="mt-6 max-w-md text-sm leading-6 text-white/46">
        В колоде {heroCards.length} карт. Каждый выбор открывает одну из граней твоего Героя.
      </p>
    </section>
  );
}

function ModeSelector({ onModeSelect }: { onModeSelect: (mode: CardMode) => void }) {
  return (
    <div className="mt-9 grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <button
        type="button"
        onClick={() => onModeSelect("intuitive")}
        className="group min-h-14 rounded-full border border-[#d8c28d]/42 bg-white px-7 py-4 text-base font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.18)] transition duration-500 hover:-translate-y-1 hover:bg-[#f4f1ff] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a]"
      >
        Выбрать интуитивно
      </button>
      <button
        type="button"
        onClick={() => onModeSelect("random")}
        className="min-h-14 rounded-full border border-white/18 bg-white/[0.07] px-7 py-4 text-base font-semibold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur transition duration-500 hover:-translate-y-1 hover:border-[#d8c28d]/54 hover:bg-white/[0.12] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a]"
      >
        Довериться случаю
      </button>
    </div>
  );
}

function IntuitiveCardPicker({
  activeIndex,
  failedImages,
  isChoosing,
  onActiveIndexChange,
  onImageError,
  onPick
}: {
  activeIndex: number;
  failedImages: Record<string, boolean>;
  isChoosing: boolean;
  onActiveIndexChange: (index: number) => void;
  onImageError: (card: HeroCard) => void;
  onPick: (card: HeroCard) => void;
}) {
  return (
    <section id="intuitive-picker" className="animate-fade-up scroll-mt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8c28d]">Выбор Героя</p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Прислушайся к первому импульсу</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/62">
          Не анализируй изображения. Выбери карту, к которой первой потянется внимание.
        </p>
      </div>

      <CardDeck
        failedImages={failedImages}
        isChoosing={isChoosing}
        onImageError={onImageError}
        onPick={onPick}
      />

      <div className="mt-9 sm:hidden">
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc((100vw-260px)/2)] pb-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Карусель карт"
          onScroll={(event) => {
            const itemWidth = 276;
            const nextIndex = Math.round(event.currentTarget.scrollLeft / itemWidth);
            onActiveIndexChange(Math.min(heroCards.length - 1, Math.max(0, nextIndex)));
          }}
        >
          {heroCards.map((card, index) => (
            <CardItem
              key={card.id}
              card={card}
              failed={Boolean(failedImages[card.slug])}
              index={index}
              isChoosing={isChoosing}
              layout="carousel"
              onImageError={() => onImageError(card)}
              onPick={() => onPick(card)}
              priority={index === 0}
            />
          ))}
        </div>
        <div className="mx-auto mt-1 flex max-w-xs items-center justify-between gap-4">
          <span className="text-sm font-semibold text-white/56">
            {activeIndex + 1} из {heroCards.length}
          </span>
          <div className="flex gap-1.5" aria-hidden="true">
            {heroCards.map((card, index) => (
              <span
                key={card.id}
                className={`h-1.5 rounded-full transition-all ${
                  activeIndex === index ? "w-6 bg-[#d8c28d]" : "w-1.5 bg-white/24"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onPick(heroCards[activeIndex])}
            className="min-h-11 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#14101d] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a]"
          >
            Выбрать
          </button>
        </div>
      </div>
    </section>
  );
}

function CardDeck({
  failedImages,
  isChoosing,
  onImageError,
  onPick
}: {
  failedImages: Record<string, boolean>;
  isChoosing: boolean;
  onImageError: (card: HeroCard) => void;
  onPick: (card: HeroCard) => void;
}) {
  return (
    <div className="hero-card-fan relative mx-auto mt-12 hidden min-h-[560px] max-w-6xl sm:block" aria-label="Все карты колоды">
      {heroCards.map((card, index) => (
        <CardItem
          key={card.id}
          card={card}
          failed={Boolean(failedImages[card.slug])}
          index={index}
          isChoosing={isChoosing}
          layout="fan"
          onImageError={() => onImageError(card)}
          onPick={() => onPick(card)}
          priority={index < 3}
        />
      ))}
    </div>
  );
}

function CardItem({
  card,
  failed,
  index,
  isChoosing,
  layout,
  onImageError,
  onPick,
  priority
}: {
  card: HeroCard;
  failed: boolean;
  index: number;
  isChoosing: boolean;
  layout: "fan" | "carousel";
  onImageError: () => void;
  onPick: () => void;
  priority: boolean;
}) {
  const fanStyle = useMemo(
    () =>
      ({
        "--card-x": `${(index - 4) * 88}px`,
        "--card-y": `${Math.abs(index - 4) * 20 + (index % 2 === 0 ? 8 : 0)}px`,
        "--card-r": `${(index - 4) * 5.5}deg`,
        "--card-z": `${20 - Math.abs(index - 4)}`
      }) as CSSProperties,
    [index]
  );

  const className =
    layout === "fan"
      ? "hero-fan-card group absolute left-1/2 top-6 w-[clamp(150px,17vw,220px)] -translate-x-1/2 cursor-pointer rounded-[1.55rem] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a]"
      : "group w-[260px] shrink-0 snap-center cursor-pointer rounded-[1.55rem] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a]";

  return (
    <button
      type="button"
      className={`${className} ${isChoosing ? "pointer-events-none hero-card-muted" : ""}`}
      style={layout === "fan" ? fanStyle : undefined}
      aria-label={`Выбрать карту ${card.number} - ${card.title}`}
      disabled={isChoosing}
      onClick={onPick}
    >
      <CardArtwork card={card} failed={failed} onImageError={onImageError} priority={priority} />
      <span className="sr-only">{card.title}</span>
    </button>
  );
}

function RandomCardPicker({ isShuffling, onDraw }: { isShuffling: boolean; onDraw: () => void }) {
  return (
    <section id="random-picker" className="animate-fade-up scroll-mt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8c28d]">Случайный выбор</p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Доверь выбор случаю</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/62">
          Удерживай свой вопрос в мыслях и нажми на колоду, когда почувствуешь готовность.
        </p>
      </div>

      <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center">
        <button
          type="button"
          className={`relative h-[390px] w-[250px] rounded-[1.8rem] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-4 focus:ring-offset-[#05040a] sm:h-[470px] sm:w-[300px] ${
            isShuffling ? "hero-shuffle" : ""
          }`}
          aria-label="Вытянуть случайную карту из закрытой колоды"
          disabled={isShuffling}
          onClick={onDraw}
        >
          {heroCards.map((card, index) => (
            <ClosedCard key={card.id} index={index} isShuffling={isShuffling} />
          ))}
        </button>

        <button
          type="button"
          onClick={onDraw}
          disabled={isShuffling}
          className="mt-9 min-h-14 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(185,167,255,0.18)] transition duration-500 hover:-translate-y-1 hover:bg-[#f4f1ff] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#05040a] disabled:cursor-wait disabled:opacity-70"
        >
          {isShuffling ? "Карта выбирается..." : "Вытянуть карту"}
        </button>
      </div>
    </section>
  );
}

function ClosedCard({ index, isShuffling }: { index: number; isShuffling: boolean }) {
  return (
    <span
      className={`hero-closed-card absolute inset-0 grid place-items-center rounded-[1.8rem] border border-[#d8c28d]/54 bg-[radial-gradient(circle_at_50%_22%,rgba(185,167,255,.28),transparent_9rem),linear-gradient(145deg,#25193a,#090713_78%)] shadow-[0_24px_80px_rgba(0,0,0,0.34)] ${
        isShuffling ? "is-shuffling" : ""
      }`}
      style={
        {
          "--closed-r": `${(index - 4) * 2.6}deg`,
          "--closed-x": `${(index - 4) * 7}px`,
          "--closed-y": `${index * -1.8}px`,
          "--closed-delay": `${index * 46}ms`
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <span className="absolute inset-4 rounded-[1.35rem] border border-[#d8c28d]/46" />
      <span className="absolute inset-8 rounded-[1rem] border border-white/10" />
      <span className="absolute h-36 w-36 rounded-full border border-[#d8c28d]/22" />
      <span className="relative text-5xl font-semibold text-[#d8c28d] drop-shadow-[0_0_24px_rgba(216,194,141,0.26)]">
        ✦
      </span>
    </span>
  );
}

function CardReveal({
  card,
  failed,
  mode,
  view,
  onImageError,
  onReset,
  onToast,
  onViewChange
}: {
  card: HeroCard;
  failed: boolean;
  mode: CardMode | null;
  view: RevealView;
  onImageError: () => void;
  onReset: () => void;
  onToast: (message: string) => void;
  onViewChange: (view: RevealView) => void;
}) {
  return (
    <section id="hero-card-result" className="animate-fade-up scroll-mt-24">
      {view === "artwork" ? (
        <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[minmax(280px,430px)_minmax(360px,1fr)]">
          <div className="mx-auto w-full max-w-[430px]">
            <CardFlipViewer card={card} failed={failed} onImageError={onImageError} priority />
          </div>
          <div className="rounded-[2rem] border border-white/12 bg-white/[0.07] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.24)] backdrop-blur sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8c28d]">Твоя карта</p>
            <h2 className="mt-4 text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-none">
              {card.number} - {card.title}
            </h2>
            <p className="mt-5 text-xl font-semibold leading-8 text-[#e8ddff]">{card.subtitle}</p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/68">{card.shortMessage}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onViewChange("meaning")}
                className="min-h-12 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#14101d] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#120b1f]"
              >
                Открыть послание
              </button>
            </div>
          </div>
        </div>
      ) : (
        <CardMeaning
          card={card}
          failed={failed}
          mode={mode}
          onImageError={onImageError}
          onReset={onReset}
          onToast={onToast}
          onViewChange={onViewChange}
        />
      )}
    </section>
  );
}

function CardMeaning({
  card,
  failed,
  mode,
  onImageError,
  onReset,
  onToast,
  onViewChange
}: {
  card: HeroCard;
  failed: boolean;
  mode: CardMode | null;
  onImageError: () => void;
  onReset: () => void;
  onToast: (message: string) => void;
  onViewChange: (view: RevealView) => void;
}) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-8 lg:grid-cols-[minmax(280px,430px)_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <CardFlipViewer card={card} failed={failed} onImageError={onImageError} priority />
        </div>

        <div className="rounded-[2rem] border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.96),rgba(244,241,255,0.9))] p-6 text-[#14101d] shadow-[0_28px_90px_rgba(0,0,0,0.24)] sm:p-9 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a62b7]">Карта Героя</p>
          <h2 className="mt-4 text-[clamp(2.6rem,7vw,5.4rem)] font-semibold leading-none text-[#17121f]">
            {card.number} - {card.title}
          </h2>
          <p className="mt-5 text-xl font-semibold leading-8 text-[#4e405f]">{card.subtitle}</p>
          <p className="mt-6 text-base leading-8 text-[#392c50]">{card.description}</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <TextBlock title="Вопросы Герою" items={card.questions} delay={0} />
            <FeelingBlock title="Что чувствует твой Герой?" items={card.emotions} delay={90} />
            <PillBlock title="Выбор Героя" items={card.choices} delay={180} />
            <HeroLabMessage message={card.finalMessage} delay={270} />
          </div>

          <div className="mt-9 flex flex-col gap-3 lg:flex-row lg:items-center">
            <Link
              href="/practice"
              data-track-event="cta_click"
              data-track-payload={JSON.stringify({
                cta: "Начать практику",
                placement: "hero_card_result",
                target: "/practice"
              })}
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full bg-[#1d122d] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_18px_54px_rgba(29,18,45,0.2)] transition hover:-translate-y-0.5 hover:bg-[#2a1a42] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
            >
              Начать практику
            </Link>
            <Link
              href="/private"
              data-track-event="cta_click"
              data-track-payload={JSON.stringify({
                cta: "Записаться на разбор",
                placement: "hero_card_result",
                target: "/private"
              })}
              className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-[#d8d2ec] bg-white/42 px-7 py-3.5 text-sm font-semibold text-[#4e405f] transition hover:-translate-y-0.5 hover:border-[#7a62b7] hover:bg-white/72 hover:text-[#1d122d] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
            >
              Записаться на разбор
            </Link>
            <ShareActions card={card} onToast={onToast} />
          </div>

          <div className="mt-7 flex flex-col gap-3 text-sm font-semibold text-[#7f728d] sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onViewChange("artwork")}
              className="inline-flex min-h-10 items-center justify-center rounded-full px-2 transition hover:text-[#1d122d] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
            >
              Вернуться к образу
            </button>
            <span className="hidden h-1 w-1 rounded-full bg-[#c7bddf] sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={onReset}
              className="inline-flex min-h-10 items-center justify-center rounded-full px-2 transition hover:text-[#1d122d] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
            >
              {mode === "random" ? "Выбрать другую карту" : "Выбрать другую карту"}
            </button>
          </div>
        </div>
      </div>
      <SessionCta />
    </div>
  );
}

function SessionCta() {
  return (
    <section className="mt-10 rounded-[2.25rem] bg-[#1d122d] p-6 text-white shadow-[0_28px_90px_rgba(0,0,0,0.24)] sm:mt-12 sm:p-9 lg:rounded-[2.5rem] lg:p-12">
      <h2 className="max-w-4xl text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-tight">
        Хочешь разобрать свою карту глубже?
      </h2>
      <Link
        href="/private"
        className="mt-8 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-white px-8 py-4 text-center text-base font-semibold text-[#14101d] shadow-[0_18px_60px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-[#f4f1ff] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-2 focus:ring-offset-[#1d122d] sm:w-auto sm:min-w-[360px]"
      >
        Записаться на личную сессию
      </Link>
    </section>
  );
}

function TextBlock({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <div className="hero-meaning-panel rounded-[1.35rem] border border-[#ded6ed] bg-white/62 p-5" style={{ "--panel-delay": `${delay}ms` } as CSSProperties}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{title}</p>
      <ul className="mt-4 space-y-3 text-base leading-7 text-[#392c50]">
        {items.map((item, index) => (
          <li
            key={item}
            className="hero-meaning-line flex gap-3"
            style={{ "--line-delay": `${delay + 120 + index * 70}ms` } as CSSProperties}
          >
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b99755]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PillBlock({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <div className="hero-meaning-panel rounded-[1.35rem] border border-[#ded6ed] bg-white/62 p-5" style={{ "--panel-delay": `${delay}ms` } as CSSProperties}>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item, index) => (
          <span
            key={item}
            className="hero-meaning-chip rounded-full border border-[#d8d2ec] bg-white/74 px-3 py-2 text-sm font-semibold text-[#392c50]"
            style={{ "--chip-delay": `${delay + 120 + index * 58}ms` } as CSSProperties}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function FeelingBlock({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  const markers = ["✦", "◇", "◐", "✧", "△", "◎", "☾", "✺", "□"];

  return (
    <div
      className="hero-meaning-panel relative overflow-hidden rounded-[1.35rem] border border-[#d8c28d]/42 bg-[linear-gradient(145deg,rgba(255,255,255,0.76),rgba(244,236,255,0.72))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.78)]"
      style={{ "--panel-delay": `${delay}ms` } as CSSProperties}
    >
      <span className="hero-orbit-ring pointer-events-none absolute right-5 top-5 h-16 w-16 rounded-full border border-[#d8c28d]/28" aria-hidden="true" />
      <span className="hero-orbit-diamond pointer-events-none absolute right-10 top-10 h-10 w-10 rotate-45 border border-[#7a62b7]/16" aria-hidden="true" />
      <div className="relative flex items-center gap-3">
        <span className="hero-feeling-star grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#d8c28d]/55 bg-white/70 text-[#b99755]" aria-hidden="true">
          ✦
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a62b7]">{title}</p>
      </div>
      <div className="relative mt-5 grid gap-2 sm:grid-cols-2">
        {items.map((item, index) => (
          <span
            key={item}
            className="hero-meaning-chip inline-flex min-h-10 items-center gap-2 rounded-full border border-[#d8d2ec] bg-white/78 px-3 py-2 text-sm font-semibold text-[#392c50] shadow-[0_8px_24px_rgba(83,57,150,0.06)]"
            style={{ "--chip-delay": `${delay + 130 + index * 62}ms` } as CSSProperties}
          >
            <span
              className="hero-feeling-marker grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f3ecff] text-xs text-[#b99755]"
              style={{ "--marker-delay": `${index * 180}ms` } as CSSProperties}
              aria-hidden="true"
            >
              {markers[index % markers.length]}
            </span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function HeroLabMessage({ message, delay }: { message: string; delay: number }) {
  return (
    <div
      className="hero-meaning-panel hero-message-panel relative overflow-hidden rounded-[1.35rem] border border-[#d8c28d]/44 bg-[#1d122d] p-5 text-white shadow-[0_18px_54px_rgba(29,18,45,0.18)]"
      style={{ "--panel-delay": `${delay}ms` } as CSSProperties}
    >
      <span className="hero-message-line pointer-events-none absolute -right-8 -top-10 h-28 w-28 rotate-12 border border-[#d8c28d]/20" aria-hidden="true" />
      <span className="hero-message-hl pointer-events-none absolute bottom-5 right-6 text-5xl leading-none text-[#d8c28d]/12" aria-hidden="true">
        HL
      </span>
      <div className="relative">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#d8c28d]/56" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d8c28d]">Послание Hero Lab</p>
        </div>
        <p className="mt-5 text-base font-semibold leading-7 text-white/88">{message}</p>
      </div>
    </div>
  );
}

function ShareActions({ card, onToast }: { card: HeroCard; onToast: (message: string) => void }) {
  async function shareCard() {
    const url = `${window.location.origin}/hero-card?card=${card.slug}`;
    const shareData = {
      title: `Карта Героя - ${card.title}`,
      text: card.shortMessage,
      url
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(url);
    onToast("Ссылка скопирована");
  }

  function saveCard() {
    const savedCards = readStoredIds(savedCardsKey);
    const nextSavedCards = Array.from(new Set([...savedCards, card.id]));
    window.localStorage.setItem(savedCardsKey, JSON.stringify(nextSavedCards));

    downloadCardImage(card.artworkImage, getCardDownloadName(card, "art"));

    if (card.meaningImage) {
      window.setTimeout(() => {
        downloadCardImage(card.meaningImage!, getCardDownloadName(card, "meaning"));
      }, 250);
    }

    onToast(card.meaningImage ? "Скачиваются обе стороны карты" : "Скачивается карта");
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={saveCard}
        className="min-h-12 rounded-full border border-[#d8d2ec] bg-white/42 px-5 py-3 text-sm font-semibold text-[#4e405f] transition hover:-translate-y-0.5 hover:border-[#7a62b7] hover:bg-white/72 hover:text-[#1d122d] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
      >
        Скачать
      </button>
      <button
        type="button"
        onClick={() => void shareCard()}
        className="min-h-12 rounded-full border border-[#d8d2ec] bg-white/42 px-5 py-3 text-sm font-semibold text-[#4e405f] transition hover:-translate-y-0.5 hover:border-[#7a62b7] hover:bg-white/72 hover:text-[#1d122d] focus:outline-none focus:ring-2 focus:ring-[#7a62b7] focus:ring-offset-2"
      >
        Поделиться
      </button>
    </div>
  );
}

function CardFlipViewer({
  card,
  failed,
  onImageError,
  priority
}: {
  card: HeroCard;
  failed: boolean;
  onImageError: () => void;
  priority: boolean;
}) {
  const [isTouchFlipped, setIsTouchFlipped] = useState(false);
  const hasMeaningImage = Boolean(card.meaningImage);

  function handlePointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (!hasMeaningImage || event.pointerType === "mouse") return;
    setIsTouchFlipped((currentValue) => !currentValue);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!hasMeaningImage) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsTouchFlipped((currentValue) => !currentValue);
    }
  }

  return (
    <div className="w-full">
      <button
        type="button"
        className={`hero-flip-card group relative mx-auto aspect-[9/16] w-full cursor-pointer rounded-[1.7rem] focus:outline-none focus:ring-2 focus:ring-[#d8c28d] focus:ring-offset-4 focus:ring-offset-[#05040a] sm:rounded-[1.9rem] ${
          isTouchFlipped ? "is-flipped" : ""
        }`}
        aria-label={`Перевернуть карту ${card.number} - ${card.title}`}
        aria-pressed={isTouchFlipped}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <span className="hero-flip-card-inner absolute inset-0 rounded-[inherit]">
          <span className="hero-flip-card-face absolute inset-0 rounded-[inherit]">
            <CardArtwork card={card} failed={failed} onImageError={onImageError} priority={priority} />
          </span>
          <span className="hero-flip-card-face hero-flip-card-back absolute inset-0 rounded-[inherit]">
            {hasMeaningImage ? (
              <CardMeaningImage card={card} priority={priority} />
            ) : (
              <CardMeaningPlaceholder card={card} />
            )}
          </span>
        </span>
      </button>
      <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white/48">
        <span className="hero-flip-hint-hover">Наведи, чтобы перевернуть</span>
        <span className="hero-flip-hint-touch">Коснись, чтобы перевернуть</span>
      </p>
    </div>
  );
}

function CardArtwork({
  card,
  failed,
  onImageError,
  priority
}: {
  card: HeroCard;
  failed: boolean;
  onImageError: () => void;
  priority: boolean;
}) {
  return (
    <div className="relative mx-auto aspect-[var(--art-aspect)] w-full overflow-hidden rounded-[1.7rem] border border-white/12 bg-[radial-gradient(circle_at_top,rgba(180,160,255,.45),rgba(22,16,40,.95))] shadow-[0_34px_100px_rgba(110,80,255,0.28),0_0_60px_rgba(155,120,255,0.16)] ring-1 ring-white/20 [--art-aspect:9/16] sm:rounded-[1.9rem]">
      {failed ? (
        <CardImagePlaceholder card={card} />
      ) : (
        <Image
          src={card.artworkImage}
          alt={`Художественная сторона карты ${card.number} - ${card.title}`}
          width={card.artworkWidth}
          height={card.artworkHeight}
          sizes="(min-width: 1024px) 430px, (min-width: 640px) 34vw, 260px"
          className="h-full w-full object-contain"
          priority={priority}
          onError={onImageError}
        />
      )}
    </div>
  );
}

function CardMeaningImage({ card, priority }: { card: HeroCard; priority: boolean }) {
  if (!card.meaningImage) {
    return <CardMeaningPlaceholder card={card} />;
  }

  return (
    <div className="relative mx-auto aspect-[var(--art-aspect)] w-full overflow-hidden rounded-[1.7rem] border border-white/12 bg-[radial-gradient(circle_at_top,rgba(244,229,255,.62),rgba(22,16,40,.95))] shadow-[0_34px_100px_rgba(110,80,255,0.28),0_0_60px_rgba(155,120,255,0.16)] ring-1 ring-white/20 [--art-aspect:9/16] sm:rounded-[1.9rem]">
      <Image
        src={card.meaningImage}
        alt={`Внутренняя сторона карты ${card.number} - ${card.title}`}
        width={card.meaningWidth ?? card.artworkWidth}
        height={card.meaningHeight ?? card.artworkHeight}
        sizes="(min-width: 1024px) 430px, (min-width: 640px) 34vw, 260px"
        className="h-full w-full object-contain"
        priority={priority}
      />
    </div>
  );
}

function CardMeaningPlaceholder({ card }: { card: HeroCard }) {
  return (
    <div className="grid h-full place-items-center rounded-[1.7rem] border border-white/12 bg-[radial-gradient(circle_at_50%_24%,rgba(255,255,255,.34),transparent_7rem),linear-gradient(180deg,#f2e9ff,#372455)] p-6 text-center text-[#241a39] shadow-[0_34px_100px_rgba(110,80,255,0.28)] ring-1 ring-white/20 sm:rounded-[1.9rem]">
      <div>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-[#b99755]/40 bg-white/40 text-2xl text-[#b99755]">
          ✦
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[#7a62b7]">
          Внутренняя сторона
        </p>
        <p className="mt-3 text-4xl font-semibold leading-none">{card.number}</p>
        <p className="mx-auto mt-5 max-w-xs text-base leading-7 text-[#392c50]">
          Расшифровка карты «{card.title}» появится позже.
        </p>
      </div>
    </div>
  );
}

function CardImagePlaceholder({ card }: { card: HeroCard }) {
  return (
    <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_24%,rgba(255,255,255,.34),transparent_7rem),linear-gradient(180deg,#1d122d,#07050d)] p-6 text-center text-white">
      <div>
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 text-2xl">
          ✦
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/58">Карта {card.number}</p>
        <p className="mt-3 text-4xl font-semibold leading-none">{card.title}</p>
      </div>
    </div>
  );
}

function getRandomCardWithoutRepeat() {
  const viewedIds = readStoredIds(viewedSessionKey);
  const availableCards = heroCards.filter((card) => !viewedIds.includes(card.id));
  const pool = availableCards.length > 0 ? availableCards : heroCards;
  const randomIndex = Math.floor(Math.random() * pool.length);
  const selectedCard = pool[randomIndex];
  const nextViewedIds = availableCards.length > 0 ? [...viewedIds, selectedCard.id] : [selectedCard.id];

  window.sessionStorage.setItem(viewedSessionKey, JSON.stringify(nextViewedIds));
  return selectedCard;
}

function downloadCardImage(imagePath: string, fileName: string) {
  const link = document.createElement("a");
  const extension = imagePath.split(".").pop()?.split("?")[0] || "png";

  link.href = imagePath;
  link.download = `${fileName}.${extension}`;
  link.rel = "noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function getCardDownloadName(card: HeroCard, side: "art" | "meaning") {
  return `hero-lab-card-${card.number}-${transliterateForFileName(card.title)}-${side}`;
}

function transliterateForFileName(value: string) {
  const letters: Record<string, string> = {
    а: "a",
    б: "b",
    в: "v",
    г: "g",
    д: "d",
    е: "e",
    ё: "e",
    ж: "zh",
    з: "z",
    и: "i",
    й: "y",
    к: "k",
    л: "l",
    м: "m",
    н: "n",
    о: "o",
    п: "p",
    р: "r",
    с: "s",
    т: "t",
    у: "u",
    ф: "f",
    х: "h",
    ц: "ts",
    ч: "ch",
    ш: "sh",
    щ: "sch",
    ъ: "",
    ы: "y",
    ь: "",
    э: "e",
    ю: "yu",
    я: "ya"
  };

  return value
    .toLowerCase()
    .split("")
    .map((letter) => letters[letter] ?? letter)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function readStoredIds(key: string) {
  const storage = key === viewedSessionKey ? window.sessionStorage : window.localStorage;
  const rawValue = storage.getItem(key);

  if (!rawValue) return [];

  try {
    const parsedValue = JSON.parse(rawValue);
    if (!Array.isArray(parsedValue)) return [];

    return parsedValue.filter((value): value is number => typeof value === "number");
  } catch {
    return [];
  }
}
