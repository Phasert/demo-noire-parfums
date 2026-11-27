import Image from "next/image";
import Link from "next/link";
import { BottleViewer } from "@/components/three/BottleViewer";
import { ScrollStory } from "@/components/home/ScrollStory";
import { Film } from "@/components/film/Film";
import { Pyramid } from "@/components/Pyramid";
import { ProductCard } from "@/components/shop";
import { collections, getProduct, products } from "@/lib/products";

const SIGNATURE_POSTER = {
  src: "/images/noire-signature-campaign.webp",
  alt: "NOIRÉ SIGNATURE campaign still: amber bottle with black cap on stone against burgundy velvet.",
};

export default function Home() {
  const signature = getProduct("noire-signature")!;
  return (
    <>
      {/* HERO + live 3D bottle */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-10 md:grid-cols-[1fr_1.15fr] md:px-8 md:pb-16 md:pt-16">
          <div className="motion-safe:animate-[rise_1s_ease_both]">
            <p className="eyebrow">Fine fragrance for men · Fictional house</p>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
              Wear the
              <br />
              <em className="text-gold">Presence.</em>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/75">
              NOIRÉ SIGNATURE — bergamot, black pepper and iris over vetiver and cedar. Turn the bottle in your hand, then press the
              atomiser.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-gold">
                Shop the collection
              </Link>
              <Link href="/finder" className="btn btn-ghost">
                Find your fragrance
              </Link>
            </div>
          </div>
          <div>
            <BottleViewer product={signature} poster={SIGNATURE_POSTER} className="aspect-square w-full md:aspect-[4/4.2]" />
            <p className="mt-3 text-xs text-muted">Drag to rotate 360° · scroll or pinch to zoom · focus and use arrow keys, +/−, R, S</p>
          </div>
        </div>
      </section>

      {/* Signature introduction: editorial campaign still */}
      <section aria-labelledby="signature-intro" className="relative border-b border-line bg-[#0d0709]">
        <div className="grid md:grid-cols-[1.35fr_1fr]">
          <div className="relative aspect-[4/5] sm:aspect-[3/2] md:aspect-auto md:min-h-[38rem]">
            <Image
              src={SIGNATURE_POSTER.src}
              alt="NOIRÉ SIGNATURE bottle with amber liquid and a black cap on dark stone, beside a halved bergamot, black peppercorns and cedar shavings, against burgundy velvet."
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover object-[52%_center]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0d0709] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0d0709]/80" />
          </div>
          <div className="flex flex-col justify-center px-5 py-14 md:px-12 lg:px-16">
            <p className="eyebrow">Campaign · NOIRÉ SIGNATURE</p>
            <h2 id="signature-intro" className="mt-5 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
              Bergamot, pepper
              <br />
              <em className="text-gold">and cedar.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/75">
              The house signature: a bright citrus opening sharpened with black pepper, settling into iris, vetiver and dry cedarwood. Amber liquid,
              heavy glass, a weighted black cap.
            </p>
            <dl className="mt-8 grid max-w-sm grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
              <div>
                <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-muted">Top</dt>
                <dd className="mt-1">Bergamot</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-muted">Heart</dt>
                <dd className="mt-1">Iris</dd>
              </div>
              <div>
                <dt className="text-[0.6rem] uppercase tracking-[0.22em] text-muted">Base</dt>
                <dd className="mt-1">Cedarwood</dd>
              </div>
            </dl>
            <Link href="/shop/noire-signature" className="btn btn-gold mt-10 self-start">
              Discover Signature
            </Link>
          </div>
        </div>
      </section>

      {/* GSAP scroll story */}
      <ScrollStory />

      {/* Film */}
      <section className="border-y border-line bg-[#08080a]" aria-labelledby="film-title">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <p className="eyebrow">The film · Original animation</p>
          <h2 id="film-title" className="mt-4 font-display text-4xl md:text-6xl">
            A Different Presence
          </h2>
          <p className="mt-4 max-w-2xl text-ivory/70">
            A silent, captioned short following one character, Adrian, from an ordinary evening to an evening reception. A fictional,
            aspirational advertisement — illustrative storytelling, not a claim about what a fragrance does.
          </p>
          <div className="mt-10">
            <Film />
          </div>
        </div>
      </section>

      {/* Pyramid */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28" aria-labelledby="pyramid-title">
        <p className="eyebrow">Anatomy of Signature</p>
        <h2 id="pyramid-title" className="mt-4 font-display text-4xl md:text-6xl">
          The fragrance pyramid
        </h2>
        <div className="mt-12">
          <Pyramid product={signature} />
        </div>
      </section>

      {/* Products */}
      <section className="border-t border-line bg-panel/40">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">The wardrobe</p>
              <h2 className="mt-4 font-display text-4xl md:text-6xl">Six signatures</h2>
            </div>
            <Link href="/shop" className="btn btn-ghost">
              View all
            </Link>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="eyebrow">Collections</p>
        <div className="mt-8 grid gap-px bg-line md:grid-cols-3">
          {collections.map((c) => (
            <Link key={c.id} href={`/collections#${c.id}`} className="group bg-obsidian p-8 transition hover:bg-panel md:p-10">
              <p className="eyebrow">{c.line}</p>
              <h3 className="mt-4 font-display text-4xl group-hover:text-gold">{c.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/70">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
