"use client";

import { useId, useState } from "react";
import type { Product } from "@/lib/products";
import { Ingredient } from "./Ingredient";

const tiers = [
  { key: "top", label: "Top notes", time: "First 15 minutes", blurb: "The opening — bright and immediate." },
  { key: "heart", label: "Heart notes", time: "15 minutes – 3 hours", blurb: "The character of the fragrance." },
  { key: "base", label: "Base notes", time: "3 hours onward", blurb: "The lasting trail on skin and fabric." },
] as const;

type Tier = (typeof tiers)[number]["key"];

/**
 * Interactive fragrance pyramid. Tiers are real buttons in a radiogroup-like tablist:
 * click/tap to select, hover to preview, arrow keys to move.
 */
export function Pyramid({ product }: { product: Pick<Product, "notes" | "name"> }) {
  const [active, setActive] = useState<Tier>("top");
  const [hover, setHover] = useState<Tier | null>(null);
  const shown = hover ?? active;
  const uid = useId();
  const tier = tiers.find((t) => t.key === shown)!;
  const notes = product.notes[shown];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % 3;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i + 2) % 3;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = 2;
    else return;
    e.preventDefault();
    // keyboard wins over a stationary pointer: drop any hover preview
    setHover(null);
    setActive(tiers[n].key);
    document.getElementById(`${uid}-tab-${tiers[n].key}`)?.focus();
  };

  // trapezoid widths for the three tiers (top is the apex). The clip is applied to a
  // background layer only, so the button's focus ring and its text are never clipped.
  const shapes = ["polygon(32% 0, 68% 0, 78% 100%, 22% 100%)", "polygon(22% 0, 78% 0, 89% 100%, 11% 100%)", "polygon(11% 0, 89% 0, 100% 100%, 0 100%)"];
  const textWidth = ["max-w-[44%]", "max-w-[64%]", "max-w-[84%]"];

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div role="tablist" aria-label={`${product.name} fragrance pyramid`} aria-orientation="vertical" className="mx-auto flex w-full max-w-md flex-col gap-1.5" onMouseLeave={() => setHover(null)}>
        {tiers.map((t, i) => {
          const on = shown === t.key;
          return (
            <button
              key={t.key}
              id={`${uid}-tab-${t.key}`}
              role="tab"
              aria-selected={active === t.key}
              aria-controls={`${uid}-panel`}
              tabIndex={active === t.key ? 0 : -1}
              onClick={() => {
                setHover(null);
                setActive(t.key);
              }}
              onMouseEnter={() => setHover(t.key)}
              onFocus={() => {
                setHover(null);
                setActive(t.key);
              }}
              onKeyDown={(e) => onKey(e, i)}
              className={`group relative flex min-h-24 w-full items-center justify-center py-2 outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian ${
                on ? "text-obsidian" : "text-ivory"
              }`}
            >
              <span
                aria-hidden
                style={{ clipPath: shapes[i] }}
                className={`absolute inset-0 transition-colors duration-500 ${on ? "bg-gold" : "bg-panel group-hover:bg-[#1e1c20]"}`}
              />
              <span className={`relative mx-auto block ${textWidth[i]}`}>
                <span className="block text-[0.6rem] uppercase tracking-[0.24em]">{t.label}</span>
                <span className={`mt-1 block font-display text-sm leading-snug sm:text-base ${on ? "" : "text-ivory/75"}`}>
                  {product.notes[t.key].map((n) => n.name).join(" · ")}
                </span>
              </span>
            </button>
          );
        })}
        <p className="mt-3 text-center text-xs text-muted">Tap, hover or use arrow keys to explore each layer.</p>
      </div>
      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} aria-live="polite" className="min-h-72">
        <p className="eyebrow">{tier.time}</p>
        <h3 className="mt-3 font-display text-4xl">{tier.label}</h3>
        <p className="mt-2 text-ivory/70">{tier.blurb}</p>
        <ul key={shown} className="mt-8 grid grid-cols-2 gap-6">
          {notes.map((n, i) => (
            <li
              key={n.name}
              className="flex flex-col items-center text-center motion-safe:animate-[rise_0.6s_ease_both]"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Ingredient name={n.name} kind={n.kind} className="h-28 w-28 md:h-32 md:w-32" />
              <span className="mt-3 font-display text-xl">{n.name}</span>
              <span className="text-[0.6rem] uppercase tracking-[0.24em] text-muted">{n.kind}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
