import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-14 px-5 py-14 md:grid-cols-[1fr_1.3fr] md:px-8 md:py-20">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">The concierge</h1>
        <p className="mt-6 max-w-sm text-ivory/70">
          Questions about a composition, a size or a simulated order? Write to us below. This is a fictional house: there is no real address,
          phone line or inbox.
        </p>
        <dl className="mt-10 space-y-5 text-sm">
          <div>
            <dt className="eyebrow">Atelier (fictional)</dt>
            <dd className="mt-1 text-ivory/80">Port of Spain, Trinidad &amp; Tobago</dd>
          </div>
          <div>
            <dt className="eyebrow">Hours (fictional)</dt>
            <dd className="mt-1 text-ivory/80">Monday – Saturday, 10:00 – 19:00</dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
