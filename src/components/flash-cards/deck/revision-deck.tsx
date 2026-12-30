"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Layers,
  RotateCcw,
} from "lucide-react";
import { MathFormula } from "@/components/ui/math-formula";
import { RichText } from "../rich-text";
import { following, rate, useProgress } from "./progress";
import type { Deck, DeckCard } from "./types";
import css from "./deck.module.css";

/** The card opens as a book from this width on. Below it flips. */
const WIDE = "(min-width: 900px)";
const FLY = 330;
const paint = ({ ground, ink, accent }: DeckCard) =>
  ({
    "--ground": ground,
    "--ink": ink,
    "--accent": accent,
  }) as React.CSSProperties;

function useWide() {
  return useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(WIDE);
      query.addEventListener("change", changed);
      return () => query.removeEventListener("change", changed);
    },
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

function Cover({ card, tip }: { card: DeckCard; tip?: string }) {
  return (
    <div
      className={`${css.cover} flex h-full justify-between ${
        // On a phone the question comes first, so it is seen without scrolling.
        tip ? "flex-col-reverse" : "flex-col"
      }`}
    >
      <div className="min-h-0 flex-1">
        <card.Art on={false} />
      </div>
      <div className={`${css.coverText} ${tip ? css.first : ""}`}>
        <p
          className={`${css.topic} flex items-baseline justify-between gap-3 font-semibold`}
        >
          <span className="opacity-90">{card.topic}</span>
          {tip && <span className="shrink-0">{tip}</span>}
        </p>
        <h3 className={`${css.question} font-extrabold`}>{card.question}</h3>
      </div>
    </div>
  );
}

function Picture({
  card,
  on,
  tall,
}: {
  card: DeckCard;
  on: boolean;
  tall: boolean;
}) {
  return (
    <div className={`${css.page} flex h-full flex-col`}>
      <div className="min-h-0 flex-1">
        <card.Art on={on} />
      </div>
      <div
        className={`${css.formula} shrink-0 overflow-x-auto px-2 text-center [&_.katex]:text-current ${
          tall ? "pb-7 pt-1" : "pb-3"
        }`}
      >
        <MathFormula
          expression={card.formula}
          display={false}
          className="whitespace-nowrap"
        />
      </div>
    </div>
  );
}

const KEY_WORD = "font-bold text-[var(--accent)]";

function Notes({ card }: { card: DeckCard }) {
  const hints = [card.hint].flat();
  return (
    <div
      className={`${css.page} flex h-full flex-col overflow-y-auto bg-white px-5 py-4 text-neutral-900 min-[900px]:p-6`}
    >
      <h4
        className={`${css.answer} font-extrabold leading-snug tracking-tight text-balance`}
      >
        <RichText text={card.answer} strong="text-[var(--accent)]" />
      </h4>
      <dl className={`${css.list} mt-3.5 space-y-2.5 leading-[1.5]`}>
        {card.notes.map(({ key, text, formula }) => (
          <div key={key ?? text}>
            {key && <dt className={`mr-1.5 inline ${KEY_WORD}`}>{key}:</dt>}
            <dd className="inline whitespace-pre-line text-neutral-700">
              <RichText text={text} strong={KEY_WORD} />
              {formula && (
                <span className="mt-1 block overflow-x-auto overflow-y-hidden py-0.5 text-neutral-900">
                  <MathFormula expression={formula} display={false} />
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-4">
        <p
          className={`${css.hint} rounded-xl px-3.5 py-2.5 leading-snug text-neutral-900`}
          style={{
            background: "color-mix(in srgb, var(--accent) 13%, #fff)",
          }}
        >
          <b>{card.hintLabel ?? "In the exam"}: </b>
          {hints.map((hint, i) => (
            <span key={hint} className={hints.length > 1 ? "block" : undefined}>
              <RichText text={hint} strong="font-bold" />
              {i < hints.length - 1 && " "}
            </span>
          ))}
        </p>
        <Link
          href={card.link.href}
          className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] hover:underline"
        >
          {card.link.label}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

/** The card on top. Drag it to a side, or open it. */
function TopCard({
  card,
  wide,
  open,
  leaving,
  onToggle,
  onRate,
}: {
  card: DeckCard;
  wide: boolean;
  open: boolean;
  leaving: 0 | 1 | -1;
  onToggle: () => void;
  onRate: (knows: boolean) => void;
}) {
  const [shift, setShift] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const x = leaving ? leaving * 900 : shift;
  const end = () => {
    if (!start.current) return;
    start.current = null;
    if (Math.abs(shift) > 95) onRate(shift > 0);
    else setShift(0);
  };
  const picture = (
    <div className={`${css.face} ${css.inside}`} inert={!open}>
      {wide ? (
        <Picture card={card} on={open} tall />
      ) : (
        <div className="flex h-full flex-col">
          <div className="h-[35%] shrink-0">
            <Picture card={card} on={open} tall={false} />
          </div>
          <div className="min-h-0 flex-1">
            <Notes card={card} />
          </div>
        </div>
      )}
    </div>
  );
  const cover = (
    <div className={css.face} aria-hidden={open}>
      <Cover card={card} tip={wide ? undefined : "Tap to open"} />
    </div>
  );
  return (
    <div
      className={css.mover}
      data-settle={shift === 0 || leaving !== 0}
      style={{
        transform: `translateX(${x}px) rotate(${x * 0.022}deg)`,
        opacity: leaving ? 0 : 1,
      }}
      onPointerDown={(event) => {
        if (event.button || leaving) return;
        start.current = { x: event.clientX, y: event.clientY };
        dragged.current = false;
      }}
      onPointerMove={(event) => {
        if (!start.current) return;
        const far = event.clientX - start.current.x;
        if (!dragged.current) {
          if (Math.abs(far) < 9) return;
          dragged.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }
        setShift(far);
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onClick={(event) => {
        if (dragged.current || (event.target as HTMLElement).closest("a"))
          return;
        onToggle();
      }}
      onDragStart={(event) => event.preventDefault()}
    >
      <div
        className={`${css.card} ${wide ? css.book : css.flip} cursor-pointer select-none`}
        data-open={open}
        data-still={shift === 0}
      >
        {wide ? (
          <>
            <div className={`${css.face} ${css.notes}`} inert={!open}>
              <Notes card={card} />
            </div>
            <div className={css.leaf}>
              {cover}
              {picture}
            </div>
          </>
        ) : (
          <>
            {cover}
            {picture}
          </>
        )}
      </div>
      {!leaving && Math.abs(shift) > 24 && (
        <span
          className={`${css.stamp} pointer-events-none absolute top-5 z-10 rounded-full px-4 py-2 text-sm font-bold text-white shadow-lg ${
            shift > 0 ? "left-5 bg-emerald-600" : "right-5 bg-neutral-900"
          }`}
          style={{ opacity: Math.min(1, Math.abs(shift) / 95) }}
        >
          {shift > 0 ? "I know it" : "Show again"}
        </span>
      )}
    </div>
  );
}

function AllCards({
  deck,
  known,
  onPick,
}: {
  deck: Deck;
  known: string[];
  onPick: (id: string) => void;
}) {
  return (
    <ul className="grid w-full max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
      {deck.cards.map((card) => (
        <li key={card.id}>
          <button
            type="button"
            onClick={() => onPick(card.id)}
            style={paint(card)}
            className="relative block aspect-[0.8] w-full cursor-pointer overflow-hidden rounded-2xl bg-[var(--ground)] text-left text-[var(--ink)] shadow-md transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <Cover card={card} />
            {known.includes(card.id) && (
              <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-emerald-600 shadow">
                <Check className="h-4 w-4 stroke-[3]" />
                <span className="sr-only">Known</span>
              </span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

const button =
  "inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-[15px] font-bold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-black min-[900px]:flex-none";
const quiet = `${button} border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100`;
/** Previous and Next. */
const walk = `${quiet} disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white`;

export function RevisionDeck({ deck }: { deck: Deck }) {
  const ids = deck.cards.map(({ id }) => id);
  const { progress, save, again } = useProgress(deck.id, ids);
  const wide = useWide();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0);
  const [grid, setGrid] = useState(false);
  /** Card on the table. Without one it is the first card still to learn. */
  const [shown, setShown] = useState<string | null>(null);
  /** A new number deals the next card, also when it is the same one again. */
  const [turn, setTurn] = useState(0);

  const { order, known } = progress;
  const find = (id: string) => deck.cards.find((one) => one.id === id);
  const card = find(shown ?? progress.queue[0] ?? "");
  const done = !card;
  const place = card ? order.indexOf(card.id) : -1;
  const tone = card ?? deck.cards[0];

  const choose = (knows: boolean) => {
    if (!card || leaving) return;
    setLeaving(knows ? 1 : -1);
    setTimeout(() => {
      // Looking at a known card again must not finish the round twice.
      const next =
        knows && known.includes(card.id)
          ? progress
          : rate(progress, card.id, knows);
      save(next);
      setShown(following(next, card.id));
      setOpen(false);
      setLeaving(0);
      setTurn((now) => now + 1);
    }, FLY);
  };
  /** Shows any card. What the student already knows stays saved. */
  const show = (id: string) => {
    if (leaving) return;
    setShown(id);
    setOpen(false);
    setGrid(false);
    setTurn((now) => now + 1);
  };
  /** One card back or ahead. An open card stays open, for quick reading. */
  const step = (by: 1 | -1) => {
    const id = order[place + by];
    if (!id || leaving) return;
    setShown(id);
    setTurn((now) => now + 1);
  };

  const keys = useRef<(event: KeyboardEvent) => void>(() => undefined);
  useEffect(() => {
    keys.current = (event) => {
      const target = event.target as HTMLElement;
      if (grid || done || target.closest("a, button, input, textarea")) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setOpen((now) => !now);
      } else if (event.key === "ArrowRight") choose(true);
      else if (event.key === "ArrowLeft") choose(false);
    };
  });
  useEffect(() => {
    const listen = (event: KeyboardEvent) => keys.current(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  // The buttons of an open card must be in view on a small phone.
  const controls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open && !wide)
      controls.current?.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
  }, [open, wide]);

  const rack = (
    <ol className="mx-auto grid grid-cols-10 justify-items-center gap-x-1 gap-y-1 sm:flex sm:items-end sm:justify-center sm:gap-1">
      {deck.cards.map((one, i) => (
        <li key={one.id}>
          <button
            type="button"
            className={`${css.token} block h-7 w-[26px] cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-black sm:h-8 sm:w-[21px]`}
            aria-current={one.id === card?.id}
            aria-label={`Card ${i + 1}, ${one.topic}${known.includes(one.id) ? ", known" : ""}`}
            title={one.topic}
            onClick={() => show(one.id)}
          >
            <deck.Token
              full={known.includes(one.id)}
              color={one.ground}
            />
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <section
      className={`${css.stage} flex min-h-full flex-col items-center px-4 pt-3 min-[900px]:pt-4`}
      style={paint(tone)}
      aria-label={`${deck.title} flash cards`}
    >
      <div className="flex w-full max-w-6xl items-center justify-between gap-3">
        <p
          className="min-w-0 text-sm font-semibold text-neutral-800"
          aria-live="polite"
        >
          {!grid && card && (
            <>
              Card {place + 1} of {ids.length} ·{" "}
            </>
          )}
          {known.length} known
          {progress.rounds > 0 && (
            <span className="font-medium text-neutral-500">
              {" "}
              · {progress.rounds} {progress.rounds === 1 ? "round" : "rounds"}{" "}
              done
            </span>
          )}
        </p>
        <button
          type="button"
          onClick={() => setGrid((now) => !now)}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-neutral-800 hover:bg-black/5"
        >
          {grid ? (
            <Layers className="h-4 w-4" />
          ) : (
            <LayoutGrid className="h-4 w-4" />
          )}
          {grid ? "Back to the deck" : "All cards"}
        </button>
      </div>

      {grid || done ? (
        <div className="flex w-full flex-1 flex-col items-center gap-5 pb-8 pt-2">
          {done && !grid && (
            <div className="flex flex-col items-center gap-3 py-2 text-center">
              {rack}
              <h2 className="text-2xl font-extrabold tracking-tight text-neutral-900 text-balance sm:text-3xl">
                You know all {ids.length} cards
              </h2>
              <p className="max-w-md text-[15px] text-neutral-600">
                Do one more round tomorrow and once more before the exam. The
                order changes every time.
              </p>
              <button
                type="button"
                onClick={() => {
                  setShown(null);
                  again(progress.rounds);
                }}
                className={`${button} flex-none bg-[#C0222E] text-white hover:bg-[#a61c27]`}
              >
                <RotateCcw className="h-4 w-4" />
                Shuffle and start round {progress.rounds + 1}
              </button>
            </div>
          )}
          <AllCards
            deck={deck}
            known={known}
            onPick={show}
          />
        </div>
      ) : (
        <>
          <div className="mb-2 mt-1 min-[1180px]:hidden">{rack}</div>
          <div className="flex w-full flex-1 items-center justify-center py-2.5">
            <div className={css.table} data-open={open && wide}>
              {order
                .slice(place + 1, place + 3)
                .reverse()
                .map((id, i, list) => (
                  <div
                    key={id}
                    className={css.waiting}
                    data-place={list.length - i}
                    style={{ background: find(id)?.ground }}
                  />
                ))}
              <TopCard
                key={`${card.id}-${turn}`}
                card={card}
                wide={wide}
                open={open}
                leaving={leaving}
                onToggle={() => setOpen((now) => !now)}
                onRate={choose}
              />
            </div>
          </div>
          <div
            ref={controls}
            className="z-20 grid w-full max-w-6xl grid-cols-2 items-center gap-2.5 py-3 min-[900px]:flex min-[900px]:justify-between"
          >
            <button
              type="button"
              className={`${walk} order-2 min-[900px]:order-none`}
              disabled={place === 0}
              onClick={() => step(-1)}
            >
              <ChevronLeft className="h-5 w-5" />
              Previous
            </button>
            <div className="order-1 col-span-2 flex items-center justify-center gap-2.5 min-[900px]:order-none min-[900px]:gap-5">
              {open ? (
                <>
                  <button
                    type="button"
                    className={quiet}
                    onClick={() => choose(false)}
                  >
                    <RotateCcw className="h-4 w-4" />
                    Show again
                  </button>
                  <div className="hidden min-[1180px]:block">{rack}</div>
                  <button
                    type="button"
                    className={`${button} bg-emerald-700 text-white hover:bg-emerald-800`}
                    onClick={() => choose(true)}
                  >
                    <Check className="h-4 w-4 stroke-[3]" />I know it
                  </button>
                </>
              ) : (
                <>
                  <div className="hidden min-[1180px]:block">{rack}</div>
                  <button
                    type="button"
                    className={`${button} bg-neutral-900 text-white hover:bg-black`}
                    onClick={() => setOpen(true)}
                  >
                    Open the card
                  </button>
                </>
              )}
            </div>
            <button
              type="button"
              className={`${walk} order-3 min-[900px]:order-none`}
              disabled={place === order.length - 1}
              onClick={() => step(1)}
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
