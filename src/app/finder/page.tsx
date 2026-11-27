import type { Metadata } from "next";
import { Finder } from "@/components/Finder";

export const metadata: Metadata = { title: "Fragrance Finder" };

export default function FinderPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14 md:px-8 md:py-20">
      <p className="eyebrow">Fragrance Finder</p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">Four questions.</h1>
      <p className="mt-4 max-w-xl text-ivory/70">Answer honestly — we&apos;ll match you to one of six fictional signatures.</p>
      <div className="mt-14">
        <Finder />
      </div>
    </div>
  );
}
