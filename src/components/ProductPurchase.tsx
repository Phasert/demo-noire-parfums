"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { formatTTD, type Product } from "@/lib/products";
import { useShop } from "@/lib/store";
import { FavouriteButton, QtyControl } from "./shop";

export function ProductPurchase({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[1].id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<string | null>(null);
  const add = useShop((s) => s.add);
  const v = product.variants.find((x) => x.id === variantId)!;

  return (
    <div>
      <p className="font-display text-3xl text-gold">{formatTTD(v.price * qty)}</p>
      <p className="mt-1 text-xs text-muted">Fictional price · VAT included · demonstration only</p>
      <fieldset className="mt-8">
        <legend className="eyebrow">Size</legend>
        <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup">
          {product.variants.map((x) => (
            <label
              key={x.id}
              className={`cursor-pointer border px-3 py-3 text-center transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold ${
                x.id === variantId ? "border-gold bg-gold/10" : "border-line hover:border-gold/60"
              }`}
            >
              <input type="radio" name="size" value={x.id} checked={x.id === variantId} onChange={() => setVariantId(x.id)} className="sr-only" />
              <span className="block font-display text-xl">{x.size} ml</span>
              <span className="block text-xs text-muted">{formatTTD(x.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <QtyControl value={qty} onChange={setQty} label={product.name} />
        <button
          className="btn btn-gold flex-1"
          onClick={() => {
            add(product.slug, v.id, qty);
            setAdded(`${qty} × ${product.name} ${v.size} ml added to your cart.`);
          }}
        >
          Add to cart
        </button>
        <FavouriteButton slug={product.slug} name={product.name} />
      </div>
      <p aria-live="polite" className="mt-4 min-h-6 text-sm">
        {added && (
          <span className="inline-flex items-center gap-2 text-gold">
            <Check size={14} /> {added}{" "}
            <Link href="/cart" className="underline underline-offset-4">
              View cart
            </Link>
          </span>
        )}
      </p>
    </div>
  );
}
