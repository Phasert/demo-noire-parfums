import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">Cart · Demonstration</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">Your selection</h1>
      <div className="mt-12">
        <CartView />
      </div>
    </div>
  );
}
