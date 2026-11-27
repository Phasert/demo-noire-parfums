"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ProductArt } from "@/components/ProductArt";
import { getProduct } from "@/lib/products";
import { useReducedMotion } from "@/lib/store";
import { useViewport, useWebGL } from "@/components/three/BottleViewer";
import type { StoryState } from "@/components/three/StoryScene";

const StoryScene = dynamic(() => import("@/components/three/StoryScene"), { ssr: false });

const beats = [
  { k: "appear", title: "It begins in the dark.", text: "The bottle emerges from obsidian black." },
  { k: "approach", title: "Closer.", text: "The camera approaches the atomiser." },
  { k: "cap", title: "The cap lifts.", text: "Weighted metal, released by hand." },
  { k: "spray", title: "One press.", text: "The atomiser sprays a fine, lit mist." },
  { k: "mist", title: "It spreads.", text: "The mist drifts and fills the room." },
  { k: "env", title: "The room changes.", text: "Obsidian warms to an evening of burgundy and gold." },
  { k: "notes", title: "The composition.", text: "Bergamot · Black Pepper · Lavender · Iris · Vetiver · Cedarwood" },
  { k: "reveal", title: "NOIRÉ SIGNATURE", text: "Wear the Presence." },
];

export function ScrollStory() {
  const reduced = useReducedMotion();
  const webgl = useWebGL();
  const product = getProduct("noire-signature")!;
  if (reduced) return <StaticStory />;
  return <AnimatedStory liquid={product.liquid} webgl={webgl} />;
}

function AnimatedStory({ liquid, webgl }: { liquid: string; webgl: boolean }) {
  const { ref: section, near, inView } = useViewport<HTMLElement>("400px");
  const state = useRef<StoryState>({ appear: 0, cam: 0, cap: 0, press: 0, mist: 0, env: 0, reveal: 0 });
  const [phase, setPhase] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = section.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const s = state.current;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      const cap = (i: number) => `[data-beat="${i}"]`;
      // captions: each beat fades in and out at its own slot (fully reversible with scrub)
      beats.forEach((_, i) => {
        if (i > 0) tl.fromTo(cap(i), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, i + 0.05);
        if (i < beats.length - 1) tl.to(cap(i), { autoAlpha: 0, y: -30, duration: 0.3 }, i + 0.75);
      });
      tl.to(s, { appear: 1, duration: 0.9 }, 0)
        .to(s, { cam: 1, duration: 1 }, 1)
        .to(s, { cap: 1, duration: 0.8 }, 2.1)
        .to(s, { press: 1, duration: 0.15 }, 3.05)
        .to(s, { press: 0, duration: 0.15 }, 3.3)
        .fromTo(s, { mist: 0 }, { mist: 4.8, duration: 2.6 }, 3.1)
        .to(s, { env: 1, duration: 1.2 }, 5)
        .fromTo("[data-note]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.3 }, 6.05)
        .to("[data-note]", { autoAlpha: 0, duration: 0.3 }, 6.8)
        .to(s, { cap: 0, duration: 0.6 }, 6.6)
        .to(s, { reveal: 1, duration: 0.9 }, 7)
        .fromTo("[data-reveal]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 7.4)
        .to({}, { duration: 0.3 });
      tl.to("[data-progress]", { scaleX: 1, duration: tl.duration() }, 0);
    }, el);
    return () => {
      ctx.revert();
    };
  }, [section]);

  const use3D = webgl && phase !== "failed";
  return (
    <section ref={section} aria-label="Scroll story: the ritual" className="relative h-[300vh] bg-obsidian md:h-[360vh]" data-testid="scroll-story">
      <div className="sticky top-0 h-dvh overflow-hidden">
        <div className="absolute inset-0">
          {/* campaign still doubles as the poster until the first 3D frame, and as the failure state */}
          <div className={`absolute inset-0 transition-opacity duration-700 ${use3D && phase === "ready" ? "opacity-0" : "opacity-100"}`}>
            <StaticBackdrop />
          </div>
          {use3D && near && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${phase === "ready" ? "opacity-100" : "opacity-0"}`}>
              <StoryScene
                state={state}
                liquid={liquid}
                active={inView}
                onReady={() => setPhase((p) => (p === "loading" ? "ready" : p))}
                onFail={() => setPhase("failed")}
              />
            </div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6))]" />
        {/* sits below the sticky site header (h-16 / md:h-20) so Skip story stays reachable mid-story */}
        <div className="absolute left-0 right-0 top-[5rem] z-10 flex items-center justify-between gap-4 px-5 md:top-[6.25rem] md:px-10">
          <p className="eyebrow">The Ritual · scroll</p>
          <a
            href="#after-story"
            className="pointer-events-auto border border-gold/60 bg-obsidian/70 px-4 py-2 text-[0.65rem] uppercase tracking-[0.25em] text-ivory backdrop-blur hover:bg-gold hover:text-obsidian"
          >
            Skip story ↓
          </a>
        </div>
        <div className="absolute inset-x-5 bottom-[12%] md:inset-x-auto md:bottom-auto md:left-10 md:top-1/2 md:w-[26rem] md:-translate-y-1/2">
          {beats.map((b, i) => (
            <div key={b.k} data-beat={i} className={`${i > 0 ? "invisible" : ""} absolute bottom-0 left-0 right-0 md:bottom-auto md:top-0`}>
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} / 08
              </p>
              <h3 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{b.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/75">{b.text}</p>
            </div>
          ))}
        </div>
        <ul className="pointer-events-none absolute inset-x-5 top-[16%] flex flex-wrap justify-center gap-2 md:inset-x-auto md:right-10 md:top-1/2 md:w-64 md:-translate-y-1/2 md:flex-col" aria-label="Fragrance notes">
          {[
            ["Top", "Bergamot"],
            ["Top", "Black Pepper"],
            ["Heart", "Lavender"],
            ["Heart", "Iris"],
            ["Base", "Vetiver"],
            ["Base", "Cedarwood"],
          ].map(([tier, note]) => (
            <li key={note} data-note className="invisible border border-line bg-obsidian/60 px-4 py-2 backdrop-blur">
              <span className="eyebrow mr-2 !text-[0.55rem]">{tier}</span>
              <span className="font-display text-lg">{note}</span>
            </li>
          ))}
        </ul>
        <div data-reveal className="invisible absolute inset-x-0 bottom-[6%] text-center">
          <Link href="/shop/noire-signature" className="btn btn-gold pointer-events-auto">
            Discover Signature
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-line">
          <div data-progress className="h-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>
      <span id="after-story" className="absolute -bottom-px" />
    </section>
  );
}

function StaticBackdrop() {
  return (
    <Image
      src="/images/noire-signature-campaign.webp"
      alt=""
      fill
      sizes="100vw"
      className="object-cover object-[60%_center] opacity-70"
    />
  );
}

/** Reduced-motion equivalent: the same eight beats as a readable, static sequence. */
function StaticStory() {
  const p = getProduct("noire-signature")!;
  return (
    <section aria-label="The ritual (static sequence)" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <p className="eyebrow">The Ritual · reduced motion</p>
      <h2 className="mt-4 font-display text-4xl md:text-5xl">Eight moments, one gesture.</h2>
      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {beats.map((b, i) => (
          <li key={b.k} className="border border-line bg-panel">
            <div className="relative aspect-[4/5] overflow-hidden">
              <ProductArt product={p} capOff={i >= 2 && i < 6} className="h-full w-full" />
              {i >= 3 && i <= 5 && <div aria-hidden className="absolute left-1/2 top-[18%] h-24 w-40 rounded-full bg-ivory/20 blur-2xl" />}
              {i >= 5 && <div aria-hidden className="absolute inset-0 bg-burgundy/30 mix-blend-screen" />}
            </div>
            <div className="p-5">
              <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-2xl">{b.title}</h3>
              <p className="mt-2 text-sm text-ivory/70">{b.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/shop/noire-signature" className="btn btn-gold mt-10">
        Discover Signature
      </Link>
    </section>
  );
}
