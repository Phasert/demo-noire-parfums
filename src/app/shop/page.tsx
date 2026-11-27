import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser } from "@/components/ShopBrowser";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">Shop · Fictional demonstration catalogue</p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">All fragrances</h1>
      <p className="mt-4 max-w-xl text-ivory/70">Six compositions in three sizes. Prices are fictional and shown in Trinidad &amp; Tobago dollars, VAT included.</p>
      <div className="mt-12">
        <Suspense fallback={<p className="text-muted">Loading catalogue…</p>}>
          <ShopBrowser />
        </Suspense>
      </div>
    </div>
  );
}
