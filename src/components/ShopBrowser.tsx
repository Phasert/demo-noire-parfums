"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProductCard } from "./shop";
import { collections, families, fromPrice, intensities, occasions, products, type Family, type Intensity, type Occasion } from "@/lib/products";
import { useHydrated, useShop } from "@/lib/store";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

function toggle<T>(arr: T[], v: T) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function ShopBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const hydrated = useHydrated();
  const favourites = useShop((s) => s.favourites);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [fam, setFam] = useState<Family[]>([]);
  const [int, setInt] = useState<Intensity[]>([]);
  const [occ, setOcc] = useState<Occasion[]>([]);
  const [maxPrice, setMaxPrice] = useState(1200);
  const [sort, setSort] = useState<Sort>("featured");
  const collection = params.get("collection");
  const favOnly = params.get("favourites") === "1";

  const setParam = (key: string, value: string | null) => {
    const sp = new URLSearchParams(params.toString());
    if (value) sp.set(key, value);
    else sp.delete(key);
    router.replace(`/shop${sp.size ? `?${sp}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const r = products.filter((p) => {
      if (term) {
        const hay = [p.name, p.description, p.family, ...Object.values(p.notes).flat().map((n) => n.name)].join(" ").toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (fam.length && !fam.includes(p.family)) return false;
      if (int.length && !int.includes(p.intensity)) return false;
      if (occ.length && !occ.some((o) => p.occasions.includes(o))) return false;
      if (fromPrice(p) > maxPrice) return false;
      if (collection && p.collection !== collection) return false;
      if (favOnly && !(hydrated && favourites.includes(p.slug))) return false;
      return true;
    });
    const s = [...r];
    if (sort === "price-asc") s.sort((a, b) => fromPrice(a) - fromPrice(b));
    else if (sort === "price-desc") s.sort((a, b) => fromPrice(b) - fromPrice(a));
    else if (sort === "name") s.sort((a, b) => a.name.localeCompare(b.name));
    else s.sort((a, b) => a.featured - b.featured);
    return s;
  }, [q, fam, int, occ, maxPrice, sort, collection, favOnly, favourites, hydrated]);

  const active = fam.length + int.length + occ.length + (maxPrice < 1200 ? 1 : 0) + (collection ? 1 : 0) + (favOnly ? 1 : 0) + (q ? 1 : 0);
  const clear = () => {
    setQ("");
    setFam([]);
    setInt([]);
    setOcc([]);
    setMaxPrice(1200);
    router.replace("/shop", { scroll: false });
  };

  const chip = (on: boolean) =>
    `border px-3 py-1.5 text-xs tracking-wide transition ${on ? "border-gold bg-gold text-obsidian" : "border-line text-ivory/80 hover:border-gold"}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <aside aria-label="Filters" className="space-y-8">
        <div>
          <label htmlFor="search" className="eyebrow">
            Search
          </label>
          <div className="relative mt-3">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
            <input id="search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, note or family…" className="field pl-9" />
          </div>
        </div>
        <fieldset>
          <legend className="eyebrow">Family</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {families.map((f) => (
              <button key={f} className={chip(fam.includes(f))} aria-pressed={fam.includes(f)} onClick={() => setFam(toggle(fam, f))}>
                {f}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="eyebrow">Intensity</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {intensities.map((f) => (
              <button key={f} className={chip(int.includes(f))} aria-pressed={int.includes(f)} onClick={() => setInt(toggle(int, f))}>
                {f}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="eyebrow">Occasion</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {occasions.map((f) => (
              <button key={f} className={chip(occ.includes(f))} aria-pressed={occ.includes(f)} onClick={() => setOcc(toggle(occ, f))}>
                {f}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="eyebrow">Collection</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {collections.map((c) => (
              <button key={c.id} className={chip(collection === c.id)} aria-pressed={collection === c.id} onClick={() => setParam("collection", collection === c.id ? null : c.id)}>
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="price" className="eyebrow">
            Starting price up to TTD {maxPrice}
          </label>
          <input id="price" type="range" min={600} max={1200} step={50} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-3 w-full accent-[#C6A76B]" />
        </div>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={favOnly} onChange={(e) => setParam("favourites", e.target.checked ? "1" : null)} className="h-4 w-4 accent-[#C6A76B]" />
          Favourites only
        </label>
      </aside>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <p className="text-sm text-muted" aria-live="polite">
            {list.length} {list.length === 1 ? "fragrance" : "fragrances"}
            {active > 0 && (
              <button onClick={clear} className="ml-4 inline-flex items-center gap-1 text-gold underline-offset-4 hover:underline">
                <X size={12} /> Clear filters
              </button>
            )}
          </p>
          <label className="flex items-center gap-3 text-sm">
            <span className="text-muted">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field w-auto bg-obsidian py-2">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
        {list.length ? (
          <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-display text-3xl">Nothing matches — yet.</p>
            <p className="mt-3 text-muted">{favOnly ? "You haven't saved any favourites that match." : "Try fewer filters or a different note."}</p>
            <button className="btn btn-ghost mt-8" onClick={clear}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
