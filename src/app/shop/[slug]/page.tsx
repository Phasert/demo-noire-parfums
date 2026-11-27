import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BottleViewer } from "@/components/three/BottleViewer";
import { Pyramid } from "@/components/Pyramid";
import { ProductPurchase } from "@/components/ProductPurchase";
import { ProductCard } from "@/components/shop";
import { ProductArt } from "@/components/ProductArt";
import { collections, getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p?.name ?? "Not found", description: p?.description };
}

export default function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:px-8" aria-busy="true">
      <div className="aspect-square animate-pulse bg-panel" />
      <div className="space-y-4">
        <div className="h-4 w-40 bg-panel" />
        <div className="h-14 w-3/4 bg-panel" />
        <div className="h-24 w-full bg-panel" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/shop/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = collections.find((c) => c.id === product.collection)!;
  const related = products.filter((p) => p.slug !== product.slug && (p.collection === product.collection || p.family === product.family)).slice(0, 3);
  const details = [
    ["Concentration", product.concentration],
    ["Family", product.family],
    ["Intensity", product.intensity],
    ["Longevity", product.longevity],
    ["Sillage", product.sillage],
    ["Season", product.season],
    ["Best for", product.occasions.join(", ")],
    ["Collection", collection.name],
  ];

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-muted">
          <Link href="/shop" className="hover:text-gold">
            Shop
          </Link>{" "}
          / <span aria-current="page">{product.name}</span>
        </nav>
      </div>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-8 md:grid-cols-[1.1fr_1fr] md:px-8 md:py-12">
        <div className="space-y-4">
          <BottleViewer
            product={product}
            className="aspect-square w-full"
            poster={
              product.slug === "noire-signature"
                ? { src: "/images/noire-signature-campaign.webp", alt: "NOIRÉ SIGNATURE campaign still: amber bottle on stone against burgundy velvet." }
                : undefined
            }
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[4/5] bg-panel">
              <ProductArt product={product} className="h-full w-full" />
            </div>
            <div className="aspect-[4/5] bg-panel">
              <ProductArt product={product} capOff className="h-full w-full" />
            </div>
          </div>
        </div>
        <div className="md:sticky md:top-28 md:self-start">
          <p className="eyebrow">
            {collection.name} · {product.concentration}
            {product.isNew ? " · New" : ""}
          </p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">{product.name}</h1>
          <p className="mt-3 font-display text-xl italic text-ivory/80">{product.tagline}</p>
          <p className="mt-6 leading-relaxed text-ivory/75">{product.description}</p>
          <div className="mt-8">
            <ProductPurchase product={product} />
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-8 text-sm">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.62rem] uppercase tracking-[0.24em] text-muted">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-sm leading-relaxed text-ivory/65">{product.story}</p>
          <p className="mt-6 border border-line p-4 text-xs text-muted">
            Fictional product created for a portfolio demonstration. Not available for sale; no orders are fulfilled.
          </p>
        </div>
      </section>
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <p className="eyebrow">Notes</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">The pyramid</h2>
          <div className="mt-10">
            <Pyramid product={product} />
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="border-t border-line bg-panel/40">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
            <h2 className="font-display text-4xl">You may also consider</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
