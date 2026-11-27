import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["Is NOIRÉ PARFUMS a real brand?", "No. NOIRÉ PARFUMS is a fictional fragrance house created by RS Technology Group as a portfolio demonstration. The products, prices and characters are invented."],
  ["Can I actually buy anything?", "No. The cart and checkout are fully functional simulations. No payment details are collected, nothing is charged and nothing ships."],
  ["Where is my cart stored?", "In your browser's local storage on this device only. Clearing site data removes your cart, favourites and simulated order."],
  ["What is the difference between EDT, EDP and Parfum?", "They describe concentration. Eau de Toilette is lighter, Eau de Parfum richer, and Parfum / Extrait the most concentrated, generally lasting longer on skin."],
  ["How do I choose a size?", "30 ml is ideal for discovery or travel, 50 ml for regular wear, and 100 ml for a signature you'll reach for daily."],
  ["How should I apply fragrance?", "One or two sprays on pulse points — neck, chest or inner wrists — from about 15 cm. Avoid rubbing, which can flatten the top notes."],
  ["The 3D bottle doesn't appear. Why?", "The interactive bottle needs WebGL. If your browser or device doesn't support it, a studio image is shown instead and every other feature still works."],
  ["Can I turn off animations?", "Yes. If your system has 'reduce motion' enabled, the scroll story and film switch to static, captioned equivalents automatically."],
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">FAQ</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">Questions, answered</h1>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {faqs.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl marker:hidden">
              {q}
              <span aria-hidden className="text-gold transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-ivory/70">{a}</p>
          </details>
        ))}
      </div>
      <p className="mt-10 text-sm text-muted">
        Still curious?{" "}
        <Link href="/contact" className="text-gold underline-offset-4 hover:underline">
          Contact the (fictional) concierge
        </Link>
        .
      </p>
    </div>
  );
}
