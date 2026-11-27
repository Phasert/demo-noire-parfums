import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout (simulated)" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">Checkout · Simulation</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">Checkout</h1>
      <div className="mt-12">
        <CheckoutForm />
      </div>
    </div>
  );
}
