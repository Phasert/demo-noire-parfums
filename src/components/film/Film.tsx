"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Captions, Pause, Play, RotateCcw } from "lucide-react";
import { ProductArt } from "@/components/ProductArt";
import { getProduct } from "@/lib/products";
import { useReducedMotion } from "@/lib/store";
import { Man } from "./Man";
import { DURATION, cues, es, frontHand, lerp, neck, poseAt, scenes, seg } from "./rig";

/** integer hash (identical on server and client — avoids hydration mismatches) */
const rnd = (i: number) => {
  let x = (i * 2654435761 + 1013904223) >>> 0;
  x = Math.imul(x ^ (x >>> 15), 2246822507) >>> 0;
  x = Math.imul(x ^ (x >>> 13), 3266489909) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) % 10000 / 10000;
};

function Apartment() {
  return (
    <g>
      <rect width={1600} height={900} fill="#16161b" />
      <rect y={760} width={1600} height={140} fill="#0e0e11" />
      {/* window with the city at night */}
      <rect x={120} y={140} width={300} height={380} fill="#0f1a2e" />
      {Array.from({ length: 26 }, (_, i) => (
        <rect key={i} x={130 + rnd(i) * 270} y={300 + rnd(i + 40) * 200} width={6 + rnd(i + 9) * 16} height={220} fill="#16233b" />
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <rect key={`w${i}`} x={135 + rnd(i + 3) * 270} y={330 + rnd(i + 70) * 180} width={3} height={4} fill="#e8c77a" opacity={0.6} />
      ))}
      <rect x={112} y={132} width={316} height={396} fill="none" stroke="#2a2a31" strokeWidth={14} />
      <line x1={270} y1={140} x2={270} y2={520} stroke="#2a2a31" strokeWidth={8} />
      {/* worn sofa, laundry */}
      <rect x={60} y={620} width={330} height={140} rx={24} fill="#2a2526" />
      <path d="M120 610 q40 -20 90 6 q-20 24 -80 14z" fill="#4c4a52" />
      {/* lamp + table */}
      <rect x={860} y={470} width={220} height={14} fill="#2b221d" />
      <rect x={876} y={484} width={12} height={276} fill="#211a16" />
      <rect x={1052} y={484} width={12} height={276} fill="#211a16" />
      <path d="M1180 300 l60 0 l30 90 h-120z" fill="#3d3328" />
      <rect x={1205} y={390} width={10} height={370} fill="#2a241f" />
      <ellipse cx={1210} cy={420} rx={260} ry={200} fill="url(#lampGlow)" />
    </g>
  );
}

function Ballroom({ t }: { t: number }) {
  return (
    <g>
      <rect width={1600} height={900} fill="url(#hall)" />
      {/* drapes */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${i * 360 - 40} 0 q40 450 0 760 h120 q-40 -310 0 -760z`} fill="#4A1824" opacity={0.85} />
      ))}
      {/* chandeliers */}
      {[300, 800, 1300].map((cx, i) => (
        <g key={cx}>
          <line x1={cx} y1={0} x2={cx} y2={90} stroke="#8a6a33" strokeWidth={2} />
          <ellipse cx={cx} cy={110} rx={90} ry={26} fill="#C6A76B" opacity={0.85} />
          {Array.from({ length: 9 }, (_, j) => (
            <circle key={j} cx={cx - 80 + j * 20} cy={128 + Math.sin(j) * 6} r={4 + Math.sin(t * 3 + j + i) * 1.2} fill="#fff1c9" />
          ))}
          <circle cx={cx} cy={120} r={180} fill="url(#chGlow)" />
        </g>
      ))}
      {/* polished floor with reflections */}
      <rect y={760} width={1600} height={140} fill="url(#floor)" />
      {[300, 800, 1300].map((cx) => (
        <ellipse key={cx} cx={cx} cy={820} rx={140} ry={16} fill="#C6A76B" opacity={0.18} />
      ))}
      {/* bokeh */}
      {Array.from({ length: 30 }, (_, i) => (
        <circle key={i} cx={rnd(i) * 1600} cy={180 + rnd(i + 5) * 420} r={6 + rnd(i + 2) * 14} fill="#e6c27e" opacity={0.08 + rnd(i + 8) * 0.12} />
      ))}
    </g>
  );
}

/** A guest: a different stylised person with their own silhouette, turning to look. */
function Guest({ x, t, turnAt, kind }: { x: number; t: number; turnAt: number; kind: "camille" | "marcus" }) {
  const turn = es(t, turnAt, turnAt + 0.6); // 0 facing right (away), 1 facing left (toward Adrian)
  const sx = lerp(1, -1, turn);
  const skin = kind === "camille" ? "#7d4f35" : "#e3b896";
  return (
    <g transform={`translate(${x} 760)`}>
      <ellipse cx={0} cy={4} rx={70} ry={9} fill="#000" opacity={0.35} />
      {kind === "camille" ? (
        <>
          <path d="M-30 -330 q30 -14 60 0 q10 120 60 330 h-180 q50 -210 60 -330z" fill="#6b1d2c" />
          <path d="M-30 -330 q30 30 60 0" stroke="#C6A76B" strokeWidth={3} fill="none" />
          <rect x={-8} y={-360} width={16} height={34} fill={skin} />
          <path d="M-30 -320 q-24 80 -8 150" stroke={skin} strokeWidth={14} strokeLinecap="round" fill="none" />
          <path d="M30 -320 q20 60 0 120" stroke={skin} strokeWidth={14} strokeLinecap="round" fill="none" />
          <path d="M-6 -205 l0 -40 l8 -8 l8 8 l0 40" fill="#e6d7b5" opacity={0.6} />
        </>
      ) : (
        <>
          <path d="M-14 -8 l-6 -230 h60 l-6 230z" fill="#3a3c42" />
          <path d="M-44 -420 q50 -12 100 0 q6 90 -4 190 h-92 q-10 -100 -4 -190z" fill="#55585f" />
          <path d="M-10 -420 h28 l-14 60z" fill="#ece8df" />
          <path d="M-2 -414 l6 50 l6 -50z" fill="#4A1824" />
          <rect x={-6} y={-448} width={22} height={32} fill={skin} />
          <rect x={-40} y={-410} width={26} height={170} rx={12} fill="#4d5057" />
          <rect x={30} y={-410} width={26} height={150} rx={12} fill="#4d5057" />
          <rect x={40} y={-268} width={8} height={34} fill="#e9e2d0" opacity={0.5} />
        </>
      )}
      <g transform={`translate(${kind === "camille" ? 0 : 6} ${kind === "camille" ? -396 : -486}) scale(${sx} 1)`}>
        <ellipse cx={0} cy={0} rx={34} ry={42} fill={skin} />
        {kind === "camille" ? (
          <>
            <path d="M-36 -6 q-4 -44 36 -46 q42 2 38 46 q-12 -26 -38 -28 q-24 2 -36 28z" fill="#140d0a" />
            <circle cx={-34} cy={-38} r={20} fill="#140d0a" />
            <circle cx={30} cy={14} r={4} fill="#C6A76B" />
          </>
        ) : (
          <>
            <path d="M-34 -10 q0 -40 34 -40 q36 0 36 36 q-20 -18 -70 4z" fill="#9b9893" />
            <path d="M-26 16 q26 40 56 6 v-6 q-28 16 -56 0z" fill="#8f8a84" />
          </>
        )}
        <ellipse cx={18} cy={-6} rx={3.5} ry={4} fill="#1b120d" />
        <path d="M14 20 q8 4 14 0" stroke="#5e2b22" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Bubble({ x, y, text, who, k }: { x: number; y: number; text: string; who: string; k: number }) {
  if (k <= 0) return null;
  const w = text.length * 17 + 60;
  return (
    <g transform={`translate(${x} ${y + (1 - k) * 20})`} opacity={k}>
      <rect x={-w / 2} y={-46} width={w} height={70} rx={4} fill="#F5F0E8" />
      <path d="M-10 24 l14 22 l8 -22z" fill="#F5F0E8" />
      <text x={0} y={-4} textAnchor="middle" fontFamily="Didot, Georgia, serif" fontSize={30} fill="#0B0B0D" fontStyle="italic">
        {text}
      </text>
      <text x={-w / 2} y={-58} fontFamily="Arial, sans-serif" fontSize={14} letterSpacing={4} fill="#C6A76B">
        {who.toUpperCase()} · GUEST
      </text>
    </g>
  );
}

function MiniBottle({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-14} y={-34} width={28} height={34} rx={3} fill="#b8873f" stroke="#f3dfa8" strokeOpacity={0.6} />
      <rect x={-14} y={-34} width={6} height={34} fill="#fff" opacity={0.3} />
      <rect x={-6} y={-42} width={12} height={8} fill="#C6A76B" />
      <rect x={-4} y={-47} width={8} height={5} fill="#0b0b0d" />
    </g>
  );
}

export function Frame({ t }: { t: number }) {
  const p = poseAt(t);
  const hand = frontHand(p);
  const nk = neck(p);
  const ball = es(t, 17.9, 18.4); // background swap under the mist sweep
  const sweep = Math.sin(seg(t, 17.6, 18.8) * Math.PI);
  // camera
  const zoom = lerp(1, 1.42, es(t, 6.8, 8.2)) - 0.42 * es(t, 12.6, 14.4) + 0.06 * es(t, 23, 25) - 0.06 * es(t, 28, 29);
  const cx = lerp(800, lerp(800, 820, es(t, 6.8, 8.2)), 1) + 40 * es(t, 23, 25);
  const cy = lerp(450, 340, es(t, 6.8, 8.2) * (1 - es(t, 12.6, 14.4)));
  const spray = seg(t, 8.8, 9.7);
  const mistFill = Math.sin(seg(t, 9.4, 14.2) * Math.PI);

  return (
    <svg viewBox="0 0 1600 900" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="lampGlow">
          <stop offset="0" stopColor="#e9b866" stopOpacity="0.35" />
          <stop offset="1" stopColor="#e9b866" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f0b10" />
          <stop offset="0.6" stopColor="#3a1520" />
          <stop offset="1" stopColor="#1a090d" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b1a12" />
          <stop offset="1" stopColor="#0b0b0d" />
        </linearGradient>
        <radialGradient id="chGlow">
          <stop offset="0" stopColor="#ffd98f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffd98f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="puff">
          <stop offset="0" stopColor="#fff6e4" stopOpacity="0.9" />
          <stop offset="0.6" stopColor="#f1dfb5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f1dfb5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(800 450) scale(${zoom}) translate(${-cx} ${-cy})`}>
        <g opacity={1 - ball}>
          <Apartment />
          {!p.holding && t < 7.8 && <MiniBottle x={930} y={470} />}
        </g>
        {ball > 0 && (
          <g opacity={ball}>
            <Ballroom t={t} />
            <Guest x={1120} t={t} turnAt={23.3} kind="camille" />
            <Guest x={1330} t={t} turnAt={23.8} kind="marcus" />
          </g>
        )}
        <Man p={p} />
        {p.holding && <MiniBottle x={hand.x} y={hand.y + 4} rot={lerp(0, -80, es(t, 8, 8.8))} />}
        {/* fine spray from the nozzle to the neck */}
        {spray > 0 && spray < 1 &&
          Array.from({ length: 60 }, (_, i) => {
            const k = (spray * 2.2 - rnd(i) * 1.2) % 1;
            if (k < 0) return null;
            const sx = lerp(hand.x - 30, nk.x - 10, k) + (rnd(i + 1) - 0.5) * 40 * k;
            const sy = lerp(hand.y - 10, nk.y + 10, k) + (rnd(i + 2) - 0.5) * 50 * k;
            return <circle key={i} cx={sx} cy={sy} r={1.5 + k * 6} fill="#fff4dc" opacity={(1 - k) * 0.8} />;
          })}
      </g>
      {/* mist that bridges B -> D */}
      {mistFill > 0.01 && (
        <g opacity={mistFill}>
          {Array.from({ length: 34 }, (_, i) => {
            const k = seg(t, 9.4 + rnd(i) * 1.2, 12.5);
            return (
              <circle
                key={i}
                cx={lerp(820, rnd(i + 3) * 1600, k) + Math.sin(t * 0.6 + i) * 30}
                cy={lerp(330, rnd(i + 7) * 900, k)}
                r={60 + k * (220 + rnd(i + 11) * 220)}
                fill="url(#puff)"
              />
            );
          })}
          <rect width={1600} height={900} fill="#f5f0e8" opacity={Math.max(0, mistFill - 0.55) * 1.2} />
        </g>
      )}
      {/* gold mist sweep that carries him into the evening */}
      {sweep > 0.01 && (
        <g opacity={sweep}>
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={i} cx={lerp(-300, 1900, seg(t, 17.6, 18.8)) - i * 60} cy={rnd(i) * 900} r={200 + rnd(i + 4) * 200} fill="url(#puff)" />
          ))}
          <rect width={1600} height={900} fill="#efe3c6" opacity={sweep * 0.8} />
        </g>
      )}
      <Bubble x={1120} y={240} text="You smell incredible." who="Camille" k={es(t, 24.4, 24.9) * (1 - es(t, 28.6, 29))} />
      <Bubble x={1290} y={110} text="What fragrance is that?" who="Marcus" k={es(t, 26.6, 27.1) * (1 - es(t, 28.6, 29))} />
      {/* letterbox */}
      <rect width={1600} height={46} fill="#000" />
      <rect y={854} width={1600} height={46} fill="#000" />
    </svg>
  );
}

function EndCard({ k }: { k: number }) {
  if (k <= 0) return null;
  return (
    <div className="absolute inset-0 grid place-items-center bg-obsidian" style={{ opacity: k }}>
      <div className="flex flex-col items-center text-center">
        <ProductArt product={getProduct("noire-signature")!} className="h-[46%] max-h-72 w-auto" />
        <p className="mt-4 font-display text-2xl md:text-4xl">One Spray. A Different Presence.</p>
        <p className="eyebrow mt-3">NOIRÉ SIGNATURE · Fictional</p>
      </div>
    </div>
  );
}

const storyboard = [2.5, 8.9, 11.6, 15, 20.5, 25.5, 27.8];

export function Film() {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [mode, setMode] = useState<"auto" | "film" | "board">("auto");
  const raf = useRef(0);
  const last = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const showBoard = mode === "board" || (mode === "auto" && reduced);

  useEffect(() => {
    if (!playing) return;
    last.current = performance.now();
    const tick = (now: number) => {
      const dt = (now - last.current) / 1000;
      last.current = now;
      setT((v) => {
        const n = v + dt;
        if (n >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return n;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing]);

  // autoplay once when the film first scrolls into view (unless reduced motion)
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          setPlaying(true);
        } else if (!e.isIntersecting && e.boundingClientRect.bottom < 0) {
          // pause only once the film has been scrolled fully past
          setPlaying(false);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const toggle = useCallback(() => {
    started.current = true;
    if (t >= DURATION) setT(0);
    setPlaying((p) => !p);
  }, [t]);

  const cue = cues.find((c) => t >= c.start && t < c.end);
  const scene = [...scenes].reverse().find((s) => t >= s.start)!;

  if (showBoard) {
    return (
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">Storyboard version — the same film as seven still frames with captions.</p>
          <button className="btn btn-ghost" onClick={() => setMode("film")}>
            <Play size={14} /> Play animated film
          </button>
        </div>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {storyboard.map((st, i) => {
            const c = cues.find((q) => st >= q.start && st < q.end)!;
            return (
              <li key={st} className="border border-line bg-panel">
                <div className="aspect-video">
                  <Frame t={st} />
                </div>
                <p className="p-4 text-sm leading-relaxed text-ivory/85">
                  <span className="eyebrow mr-2">{scenes[i].id}</span>
                  {c.text}
                </p>
              </li>
            );
          })}
          <li className="border border-line bg-panel">
            <div className="relative aspect-video">
              <EndCard k={1} />
            </div>
            <p className="p-4 text-sm text-ivory/85">
              <span className="eyebrow mr-2">End</span>One Spray. A Different Presence.
            </p>
          </li>
        </ol>
      </div>
    );
  }

  return (
    <div>
      <div
        ref={box}
        className="relative aspect-[4/3] w-full overflow-hidden bg-black sm:aspect-video"
        role="region"
        aria-label="Animated film: A Different Presence. Silent, with captions."
        data-testid="film"
      >
        <div className="absolute inset-0 [&_svg]:h-full [&_svg]:w-full [&_svg]:object-cover">
          <Frame t={Math.min(t, 29.5)} />
        </div>
        <EndCard k={seg(t, 29, 30)} />
        {captions && cue && (
          <p className="absolute inset-x-4 bottom-[9%] mx-auto max-w-3xl bg-black/70 px-4 py-2 text-center text-sm text-ivory sm:text-base" aria-live="off">
            {cue.text}
          </p>
        )}
        <p className="absolute left-4 top-[7%] eyebrow">{scene.label}</p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button className="btn btn-gold" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"}>
          {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause" : t >= DURATION ? "Replay" : "Play"}
        </button>
        <button
          className="btn btn-ghost"
          onClick={() => {
            started.current = true;
            setT(0);
            setPlaying(true);
          }}
          aria-label="Restart film"
        >
          <RotateCcw size={14} /> Restart
        </button>
        <button className="btn btn-ghost" aria-pressed={captions} onClick={() => setCaptions((c) => !c)}>
          <Captions size={14} /> Captions {captions ? "on" : "off"}
        </button>
        <button className="btn btn-ghost" onClick={() => { setPlaying(false); setMode("board"); }}>
          Storyboard
        </button>
        <label className="flex min-w-48 flex-1 items-center gap-3 text-xs text-muted">
          <span className="sr-only">Film position</span>
          <input
            type="range"
            min={0}
            max={DURATION}
            step={0.1}
            value={t}
            onChange={(e) => {
              started.current = true;
              setT(Number(e.target.value));
            }}
            className="w-full accent-[#C6A76B]"
            aria-valuetext={`${t.toFixed(0)} of ${DURATION} seconds, ${scene.label}`}
          />
          <span aria-hidden className="tabular-nums">
            {t.toFixed(0).padStart(2, "0")}s
          </span>
        </label>
      </div>
      <nav aria-label="Film scenes" className="mt-3 flex flex-wrap gap-2">
        {scenes.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              started.current = true;
              setT(s.start + 0.01);
            }}
            aria-current={scene.id === s.id ? "true" : undefined}
            className="border border-line px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-ivory/70 hover:border-gold hover:text-gold aria-[current=true]:border-gold aria-[current=true]:text-gold"
          >
            {s.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
