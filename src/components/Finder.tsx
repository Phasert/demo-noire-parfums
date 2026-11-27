"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductArt } from "./ProductArt";
import { formatTTD, products, type Product } from "@/lib/products";
import { useShop } from "@/lib/store";

type Score = Partial<Record<Product["slug"], number>>;
const q: { q: string; options: { label: string; score: Score }[] }[] = [
  {
    q: "When will you wear it most?",
    options: [
      { label: "Daytime, at work and outdoors", score: { "noire-eclat": 3, "noire-velvet": 1, "noire-signature": 1 } },
      { label: "Dinners and evenings out", score: { "noire-signature": 2, "noire-amber": 2, "noire-velvet": 2 } },
      { label: "Late nights", score: { "noire-midnight": 3, "noire-oud": 2 } },
      { label: "Every day — one signature", score: { "noire-signature": 3, "noire-eclat": 1 } },
    ],
  },
  {
    q: "Pick the texture you're drawn to.",
    options: [
      { label: "Crisp citrus and fresh air", score: { "noire-eclat": 3, "noire-signature": 1 } },
      { label: "Warm spice and resin", score: { "noire-amber": 3, "noire-oud": 1 } },
      { label: "Smoke and cool woods", score: { "noire-midnight": 3, "noire-oud": 1 } },
      { label: "Soft suede and iris", score: { "noire-velvet": 3, "noire-signature": 1 } },
    ],
  },
  {
    q: "How noticeable should it be?",
    options: [
      { label: "Close to the skin", score: { "noire-eclat": 2, "noire-velvet": 2 } },
      { label: "Present, never loud", score: { "noire-signature": 2, "noire-amber": 2 } },
      { label: "Remembered after I leave", score: { "noire-oud": 3, "noire-midnight": 2 } },
    ],
  },
  {
    q: "Choose a setting.",
    options: [
      { label: "A rooftop at noon", score: { "noire-eclat": 2 } },
      { label: "A tailor's atelier", score: { "noire-signature": 2, "noire-velvet": 1 } },
      { label: "A jazz bar at 1 a.m.", score: { "noire-midnight": 2, "noire-velvet": 1 } },
      { label: "A library with a fireplace", score: { "noire-oud": 2, "noire-amber": 2 } },
    ],
  },
];

export function Finder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const add = useShop((s) => s.add);
  const [added, setAdded] = useState(false);

  const done = step >= q.length;
  const choose = (i: number) => {
    const next = [...answers.slice(0, step), i];
    setAnswers(next);
    setStep(step + 1);
  };

  if (done) {
    const total: Record<string, number> = {};
    answers.forEach((a, i) => Object.entries(q[i].options[a].score).forEach(([k, v]) => (total[k] = (total[k] ?? 0) + (v ?? 0))));
    const ranked = [...products].sort((a, b) => (total[b.slug] ?? 0) - (total[a.slug] ?? 0) || a.featured - b.featured);
    const best = ranked[0];
    const v = best.variants[1];
    return (
      <div className="grid items-center gap-10 md:grid-cols-2" aria-live="polite">
        <div className="aspect-[4/5] bg-panel">
          <ProductArt product={best} className="h-full w-full" />
        </div>
        <div>
          <p className="eyebrow">Your match</p>
          <h2 className="mt-3 font-display text-5xl">{best.name}</h2>
          <p className="mt-3 font-display text-xl italic text-ivory/80">{best.tagline}</p>
          <p className="mt-5 text-ivory/70">{best.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              className="btn btn-gold"
              onClick={() => {
                add(best.slug, v.id);
                setAdded(true);
              }}
            >
              {added ? "Added to cart" : `Add ${v.size} ml · ${formatTTD(v.price)}`}
            </button>
            <Link href={`/shop/${best.slug}`} className="btn btn-ghost">
              View details
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted">
            Also consider:{" "}
            {ranked.slice(1, 3).map((p, i) => (
              <span key={p.slug}>
                {i > 0 && " · "}
                <Link href={`/shop/${p.slug}`} className="text-gold hover:underline">
                  {p.name}
                </Link>
              </span>
            ))}
          </p>
          <button
            className="mt-6 text-sm underline underline-offset-4 hover:text-gold"
            onClick={() => {
              setStep(0);
              setAnswers([]);
              setAdded(false);
            }}
          >
            Retake the quiz
          </button>
        </div>
      </div>
    );
  }

  const cur = q[step];
  return (
    <div>
      <div className="flex items-center gap-4">
        <p className="eyebrow">
          Question {step + 1} of {q.length}
        </p>
        <div className="h-px flex-1 bg-line" aria-hidden>
          <div className="h-px bg-gold transition-all" style={{ width: `${(step / q.length) * 100}%` }} />
        </div>
      </div>
      <fieldset className="mt-8">
        <legend className="font-display text-4xl md:text-5xl">{cur.q}</legend>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {cur.options.map((o, i) => (
            <button
              key={o.label}
              onClick={() => choose(i)}
              aria-pressed={answers[step] === i}
              className="border border-line p-6 text-left text-lg transition hover:border-gold hover:bg-panel aria-pressed:border-gold"
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      {step > 0 && (
        <button className="mt-8 text-sm underline underline-offset-4 hover:text-gold" onClick={() => setStep(step - 1)}>
          ← Previous question
        </button>
      )}
    </div>
  );
}
