"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { ProductArt } from "./ProductArt";
import { QtyControl } from "./shop";
import { totals } from "@/lib/cart";
import { FREE_SHIPPING_OVER, formatTTD } from "@/lib/products";
import { useHydrated, useShop } from "@/lib/store";

export function CartView() {
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const setQty = useShop((s) => s.setQty);
  const remove = useShop((s) => s.remove);
  if (!hydrated) return <p className="text-muted">Loading your cart…</p>;
  const t = totals(cart);
  if (!t.lines.length) {
    return (
      <div className="py-20 text-center">
        <p className="font-display text-3xl">Your cart is empty.</p>
        <Link href="/shop" className="btn btn-gold mt-8">
          Explore fragrances
        </Link>
      </div>
    );
  }
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y divide-line border-y border-line">
        {t.lines.map((l) => (
          <li key={`${l.slug}-${l.variantId}`} className="flex gap-5 py-6">
            <Link href={`/shop/${l.slug}`} className="w-24 shrink-0 bg-panel sm:w-28">
              <ProductArt product={l.product} className="aspect-[4/5] h-full w-full" label={false} />
            </Link>
            <div className="flex flex-1 flex-col justify-between gap-3">
              <div className="flex justify-between gap-4">
                <div>
                  <Link href={`/shop/${l.slug}`} className="font-display text-xl hover:text-gold">
                    {l.product.name}
                  </Link>
                  <p className="text-sm text-muted">
                    {l.variant.size} ml · {l.product.concentration}
                  </p>
                </div>
                <p className="text-gold">{formatTTD(l.lineTotal)}</p>
              </div>
              <div className="flex items-center justify-between">
                <QtyControl value={l.qty} onChange={(n) => setQty(l.slug, l.variantId, n)} label={`${l.product.name} ${l.variant.size} ml`} />
                <button onClick={() => remove(l.slug, l.variantId)} className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold" aria-label={`Remove ${l.product.name} ${l.variant.size} ml`}>
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <aside className="h-fit border border-line bg-panel p-6" aria-label="Order summary">
        <h2 className="font-display text-2xl">Summary</h2>
        <dl className="mt-6 space-y-3 text-sm">
          <Row k={`Subtotal (${t.count} ${t.count === 1 ? "item" : "items"})`} v={formatTTD(t.subtotal)} />
          <Row k="Standard delivery" v={t.shipping === 0 ? "Complimentary" : formatTTD(t.shipping)} />
          <Row k="Includes VAT (12.5%)" v={formatTTD(t.vat)} />
          <div className="border-t border-line pt-3">
            <Row k="Total" v={formatTTD(t.total)} strong />
          </div>
        </dl>
        {t.subtotal < FREE_SHIPPING_OVER && <p className="mt-4 text-xs text-muted">Complimentary standard delivery over {formatTTD(FREE_SHIPPING_OVER)}.</p>}
        <Link href="/checkout" className="btn btn-gold mt-6 w-full">
          Checkout
        </Link>
        <p className="mt-4 text-xs text-muted">Simulated checkout — no payment is taken.</p>
      </aside>
    </div>
  );
}

export function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "text-base text-ivory" : "text-ivory/75"}`}>
      <dt>{k}</dt>
      <dd className={strong ? "font-display text-xl text-gold" : ""}>{v}</dd>
    </div>
  );
}
