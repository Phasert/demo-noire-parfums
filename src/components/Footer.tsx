import Link from "next/link";

const cols = [
  { title: "Shop", links: [["/shop", "All fragrances"], ["/collections", "Collections"], ["/finder", "Fragrance Finder"], ["/cart", "Cart"]] },
  { title: "House", links: [["/about", "About"], ["/contact", "Contact"], ["/faq", "FAQ"]] },
  { title: "Legal", links: [["/privacy", "Privacy"], ["/terms", "Terms"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-2xl tracking-[0.28em]">NOIRÉ</p>
          <p className="mt-3 font-display text-lg italic text-gold">Wear the Presence.</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            NOIRÉ PARFUMS is a fictional fragrance house created as a portfolio demonstration by RS Technology Group. No products are sold,
            no payments are taken and no orders are fulfilled.
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="eyebrow">{c.title}</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line px-5 py-6 text-center text-xs text-muted">
        © 2026 NOIRÉ PARFUMS (fictional) · Demonstration by RS Technology Group · Prices in fictional TTD
      </div>
    </footer>
  );
}
