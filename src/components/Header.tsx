"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useHydrated, useShop } from "@/lib/store";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/finder", label: "Fragrance Finder" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(path);
  const hydrated = useHydrated();
  const count = useShop((s) => s.cart.reduce((n, l) => n + l.qty, 0));
  const favs = useShop((s) => s.favourites.length);

  // close the menu when the route changes (derived during render, no effect)
  if (open && openedAt !== path) {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-obsidian/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <button
          className="-ml-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => {
            setOpenedAt(path);
            setOpen((o) => !o);
          }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link href="/" className="font-display text-xl tracking-[0.28em] md:text-2xl" aria-label="NOIRÉ PARFUMS home">
          NOIRÉ<span className="hidden text-gold sm:inline"> PARFUMS</span>
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-8">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={path.startsWith(n.href) ? "page" : undefined}
                  className="text-[0.7rem] uppercase tracking-[0.26em] text-ivory/80 transition hover:text-gold aria-[current=page]:text-gold"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Link href="/shop?favourites=1" className="relative p-2 hover:text-gold" aria-label={`Favourites${hydrated && favs ? `, ${favs} saved` : ""}`}>
            <Heart size={20} />
            {hydrated && favs > 0 && <Badge n={favs} />}
          </Link>
          <Link href="/cart" className="relative p-2 hover:text-gold" aria-label={`Cart${hydrated ? `, ${count} items` : ""}`}>
            <ShoppingBag size={20} />
            {hydrated && count > 0 && <Badge n={count} />}
          </Link>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 top-16 bottom-0 z-50 bg-obsidian px-6 py-10 lg:hidden">
          <ul className="space-y-6">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/faq", label: "FAQ" }, { href: "/cart", label: "Cart" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setOpen(false)} className="font-display text-3xl hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <span aria-hidden className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-obsidian">
      {n}
    </span>
  );
}
