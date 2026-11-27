"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import { ProductArt } from "./ProductArt";
import { formatTTD, fromPrice, type Product } from "@/lib/products";
import { MAX_QTY, useHydrated, useShop } from "@/lib/store";

export function FavouriteButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const hydrated = useHydrated();
  const fav = useShop((s) => s.favourites.includes(slug));
  const toggle = useShop((s) => s.toggleFavourite);
  const on = hydrated && fav;
  return (
    <button
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from favourites` : `Save ${name} to favourites`}
      className={`grid h-10 w-10 place-items-center rounded-full border border-line bg-obsidian/60 backdrop-blur transition hover:border-gold ${className}`}
    >
      <Heart size={16} className={on ? "fill-gold text-gold" : "text-ivory"} />
    </button>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  void priority;
  return (
    <article className="group relative">
      <Link href={`/shop/${product.slug}`} className="block overflow-hidden" aria-label={`${product.name} — view details`}>
        <div className="aspect-[4/5] overflow-hidden bg-panel">
          <ProductArt product={product} className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
        </div>
      </Link>
      <FavouriteButton slug={product.slug} name={product.name} className="absolute right-3 top-3" />
      {product.isNew && <span className="absolute left-3 top-3 bg-ivory px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-obsidian">New</span>}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl tracking-wide">
            <Link href={`/shop/${product.slug}`} className="hover:text-gold">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted">
            {product.family} · {product.intensity}
          </p>
        </div>
        <p className="shrink-0 text-sm text-gold">from {formatTTD(fromPrice(product))}</p>
      </div>
      <QuickAdd product={product} />
    </article>
  );
}

function QuickAdd({ product }: { product: Product }) {
  const add = useShop((s) => s.add);
  const [done, setDone] = useState(false);
  const v = product.variants[1];
  return (
    <button
      className="btn btn-ghost mt-4 w-full"
      onClick={() => {
        add(product.slug, v.id);
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
      aria-label={`Add ${product.name} ${v.size} ml to cart`}
    >
      {done ? (
        <>
          <Check size={14} /> Added
        </>
      ) : (
        `Add ${v.size} ml · ${formatTTD(v.price)}`
      )}
    </button>
  );
}

export function QtyControl({
  value,
  onChange,
  label,
  min = 1,
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  min?: number;
}) {
  return (
    <div className="inline-flex items-center border border-line" role="group" aria-label={`Quantity for ${label}`}>
      <button className="grid h-10 w-10 place-items-center hover:text-gold disabled:opacity-30" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus size={14} />
      </button>
      <output className="w-10 text-center tabular-nums" aria-live="polite">
        {value}
      </output>
      <button className="grid h-10 w-10 place-items-center hover:text-gold disabled:opacity-30" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">
        <Plus size={14} />
      </button>
    </div>
  );
}
