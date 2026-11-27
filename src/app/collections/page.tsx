import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/shop";
import { collections, products } from "@/lib/products";

export const metadata: Metadata = { title: "Collections" };

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">Collections</p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">Three moods, six signatures</h1>
      {collections.map((c, i) => {
        const items = products.filter((p) => p.collection === c.id);
        return (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className="scroll-mt-28 border-t border-line pt-14 mt-16">
            <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
              <div>
                <p className="eyebrow">
                  {String(i + 1).padStart(2, "0")} · {c.line}
                </p>
                <h2 id={`${c.id}-h`} className="mt-3 font-display text-5xl">
                  {c.name}
                </h2>
                <p className="mt-4 max-w-sm text-ivory/70">{c.description}</p>
                <Link href={`/shop?collection=${c.id}`} className="btn btn-ghost mt-8">
                  Shop {c.name}
                </Link>
              </div>
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
                {items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
