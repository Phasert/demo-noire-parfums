"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatTTD } from "@/lib/products";
import { useHydrated, useShop } from "@/lib/store";
import { Row } from "./CartView";

export function Confirmation() {
  const hydrated = useHydrated();
  const order = useShop((s) => s.lastOrder);
  if (!hydrated) {
    return (
      <div className="text-center">
        <h1 className="font-display text-4xl">Order confirmation</h1>
        <p className="mt-4 text-muted" role="status">
          Loading your simulated order…
        </p>
      </div>
    );
  }
  if (!order) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="eyebrow">Order confirmation · Simulation</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">No simulated order to show</h1>
        <p className="mt-4 text-ivory/70">
          Confirmations appear here after you place a simulated order in this browser. NOIRÉ PARFUMS is fictional — nothing is charged or
          shipped.
        </p>
        <Link href="/shop" className="btn btn-gold mt-8">
          Visit the shop
        </Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl text-center">
      <CheckCircle2 className="mx-auto text-gold" size={48} aria-hidden />
      <p className="eyebrow mt-6">Simulated order confirmed</p>
      <h1 className="mt-4 font-display text-5xl">Thank you, {order.customer.name.split(" ")[0]}.</h1>
      <p className="mt-4 text-ivory/70">
        Demonstration order <strong className="text-ivory">{order.id}</strong> was recorded in this browser on {new Date(order.createdAt).toLocaleString("en-TT")}.
        Nothing was charged, no email was sent and nothing will ship — NOIRÉ PARFUMS is fictional.
      </p>
      <div className="mt-10 border border-line bg-panel p-6 text-left">
        <ul className="space-y-2 text-sm">
          {order.lines.map((l) => (
            <li key={`${l.slug}-${l.variantId}`} className="flex justify-between gap-4 text-ivory/80">
              <span>
                {l.qty} × {l.name} {l.size} ml
              </span>
              <span>{formatTTD(l.price * l.qty)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
          <Row k="Subtotal" v={formatTTD(order.subtotal)} />
          <Row k={`Delivery (${order.customer.delivery}, ${order.customer.city})`} v={order.shipping ? formatTTD(order.shipping) : "Complimentary"} />
          <Row k="Includes VAT" v={formatTTD(order.vat)} />
          <div className="border-t border-line pt-3">
            <Row k="Total (simulated)" v={formatTTD(order.total)} strong />
          </div>
        </dl>
      </div>
      <Link href="/shop" className="btn btn-gold mt-10">
        Continue browsing
      </Link>
    </div>
  );
}
