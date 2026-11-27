import type { Metadata } from "next";
import Link from "next/link";
import { ProductArt } from "@/components/ProductArt";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <p className="eyebrow">About the house</p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">
            Presence is
            <br />
            <em className="text-gold">a decision.</em>
          </h1>
          <p className="mt-8 max-w-md leading-relaxed text-ivory/75">
            NOIRÉ is an imagined Caribbean-born fragrance house for men who dress with intent. Its compositions borrow from tailoring: a clean
            line, a confident shoulder, a detail you only notice up close.
          </p>
          <p className="mt-4 max-w-md leading-relaxed text-ivory/75">
            The house, its perfumers and its fragrances are fictional — created by RS Technology Group to demonstrate premium, interactive
            e-commerce: real-time 3D, cinematic motion and a complete simulated shopping flow.
          </p>
          <Link href="/shop" className="btn btn-gold mt-10">
            Explore the collection
          </Link>
        </div>
        <div className="aspect-[4/5] bg-panel">
          <ProductArt product={getProduct("noire-oud")!} className="h-full w-full" />
        </div>
      </section>
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-7xl gap-px bg-line px-0 md:grid-cols-3">
          {[
            ["Composition", "Each scent is built as a three-tier pyramid — top, heart and base — so it evolves through the evening."],
            ["Craft", "Heavy glass, a weighted metal cap and a fine-mist atomiser: the ritual matters as much as the result."],
            ["Honesty", "No invented reviews, no testimonials, no claims. Just the notes, the details and the story."],
          ].map(([h, b]) => (
            <div key={h} className="bg-obsidian p-10">
              <h2 className="font-display text-3xl text-gold">{h}</h2>
              <p className="mt-4 text-ivory/70">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
