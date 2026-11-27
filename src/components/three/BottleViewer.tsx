"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Minus, Plus, RotateCcw, RotateCw, Sparkles, Undo2 } from "lucide-react";
import { ProductArt } from "@/components/ProductArt";
import type { Product } from "@/lib/products";
import { useReducedMotion } from "@/lib/store";
import type { ViewerApi } from "./ViewerScene";

const ViewerScene = dynamic(() => import("./ViewerScene"), { ssr: false, loading: () => null });

let webglCache: boolean | null = null;
function detectWebGL() {
  if (webglCache !== null) return webglCache;
  try {
    const c = document.createElement("canvas");
    webglCache = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglCache = false;
  }
  return webglCache;
}
const noopSub = () => () => {};
export function useWebGL() {
  return useSyncExternalStore(noopSub, detectWebGL, () => true);
}

class GLBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Tracks whether an element is near (mount) and actually in (render) the viewport. */
export function useViewport<T extends Element>(margin = "300px") {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return { ref, near, inView };
}

type Props = {
  product: Pick<Product, "slug" | "name" | "liquid" | "glow" | "backdrop" | "featured">;
  className?: string;
  /** optional photographic poster shown while the 3D scene initialises */
  poster?: { src: string; alt: string };
};

type Phase = "loading" | "ready" | "failed";

const LOAD_TIMEOUT = 15000;
const SPRAY_TIMEOUT = 8000;

export function BottleViewer({ product, className = "", poster }: Props) {
  const api = useRef<ViewerApi>(null);
  const { ref: host, near, inView } = useViewport<HTMLDivElement>();
  const [status, setStatus] = useState("");
  const [spraying, setSpraying] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const webgl = useWebGL();
  const reduced = useReducedMotion();
  const fallback = !webgl || phase === "failed";
  const ready = !fallback && phase === "ready";
  const sprayTimer = useRef<number>(0);

  const fail = useCallback(() => {
    setPhase("failed");
    setSpraying(false);
    setStatus("3D view unavailable — showing the still image.");
  }, []);

  // if the scene never becomes ready (slow device / stalled driver), fall back to the still
  useEffect(() => {
    if (!near || phase !== "loading" || !webgl) return;
    const id = window.setTimeout(fail, LOAD_TIMEOUT);
    return () => window.clearTimeout(id);
  }, [near, phase, webgl, fail]);

  useEffect(() => () => window.clearTimeout(sprayTimer.current), []);

  const endSpray = useCallback(() => {
    window.clearTimeout(sprayTimer.current);
    setSpraying(false);
  }, []);

  const act = (fn: (a: ViewerApi) => void, msg: string) => {
    if (!ready || !api.current) return;
    fn(api.current);
    setStatus(msg);
  };

  const spray = () => {
    if (spraying) return;
    if (fallback) {
      setSpraying(true);
      setStatus("Spray played on the still image.");
      sprayTimer.current = window.setTimeout(endSpray, 1800);
      return;
    }
    if (!ready || !api.current) return;
    setSpraying(true);
    api.current.spray();
    setStatus("Cap lifted, atomiser pressed — mist released.");
    // safety net: never leave the button stuck if the scene stops rendering mid-spray
    sprayTimer.current = window.setTimeout(endSpray, SPRAY_TIMEOUT);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key.toLowerCase();
    if (k === "s") {
      e.preventDefault();
      spray();
      return;
    }
    if (!ready) return;
    const map: Record<string, () => void> = {
      arrowleft: () => act((a) => a.rotate(-Math.PI / 8), "Rotated left"),
      arrowright: () => act((a) => a.rotate(Math.PI / 8), "Rotated right"),
      arrowup: () => act((a) => a.rotate(0, -0.18), "Tilted up"),
      arrowdown: () => act((a) => a.rotate(0, 0.18), "Tilted down"),
      "+": () => act((a) => a.zoom(0.82), "Zoomed in"),
      "=": () => act((a) => a.zoom(0.82), "Zoomed in"),
      "-": () => act((a) => a.zoom(1.22), "Zoomed out"),
      r: () => act((a) => a.reset(), "View reset"),
    };
    const fn = map[k];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  const btn = "grid h-10 w-10 place-items-center border border-line bg-obsidian/70 text-ivory backdrop-blur transition hover:border-gold hover:text-gold";
  const still = poster ? (
    <Image src={poster.src} alt={poster.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
  ) : (
    <ProductArt product={product} className="h-full w-full" />
  );

  return (
    <div className={`relative overflow-hidden bg-obsidian ${className}`} ref={host} data-phase={fallback ? "fallback" : phase}>
      <div
        tabIndex={0}
        role="group"
        aria-roledescription={fallback ? "product image" : "3D viewer"}
        aria-label={
          fallback
            ? `${product.name}. Interactive 3D is unavailable, showing a still image. Press S or use the Spray button to replay the spray.`
            : `${product.name} interactive 3D bottle. Drag to rotate 360 degrees. Keyboard: arrow keys rotate, plus and minus zoom, R resets, S sprays.`
        }
        aria-busy={!fallback && phase === "loading"}
        onKeyDown={onKey}
        className={`absolute inset-0 ${ready ? "cursor-grab active:cursor-grabbing" : ""}`}
        data-testid="bottle-viewer"
      >
        {/* poster / still: visible while loading and as the failure state */}
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={ready}>
          {still}
          {fallback && spraying && (
            <div aria-hidden className="pointer-events-none absolute left-[52%] top-[14%] h-40 w-64 rounded-full bg-ivory/25 blur-3xl motion-safe:animate-[rise_1.2s_ease_both]" />
          )}
          {!fallback && phase === "loading" && (
            <p role="status" className="absolute inset-x-0 top-4 text-center text-[0.65rem] uppercase tracking-[0.3em] text-ivory/70">
              Preparing the 3D studio…
            </p>
          )}
          {fallback && (
            <p className="absolute inset-x-4 top-4 text-center text-xs text-ivory/80">3D view unavailable on this device — showing the still image.</p>
          )}
        </div>
        {!fallback && near && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <GLBoundary onError={fail}>
              <ViewerScene
                apiRef={api}
                liquid={product.liquid}
                label={product.name.replace("NOIRÉ ", "")}
                reducedMotion={reduced}
                active={inView}
                onReady={() => setPhase((p) => (p === "loading" ? "ready" : p))}
                onFail={fail}
                onSprayEnd={endSpray}
              />
            </GLBoundary>
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-3 sm:p-4">
        {ready ? (
          <div className="pointer-events-auto flex gap-1.5" role="toolbar" aria-label="3D view controls">
            <button className={btn} onClick={() => act((a) => a.rotate(-Math.PI / 4), "Rotated left")} aria-label="Rotate left">
              <RotateCcw size={16} />
            </button>
            <button className={btn} onClick={() => act((a) => a.rotate(Math.PI / 4), "Rotated right")} aria-label="Rotate right">
              <RotateCw size={16} />
            </button>
            <button className={btn} onClick={() => act((a) => a.zoom(0.82), "Zoomed in")} aria-label="Zoom in">
              <Plus size={16} />
            </button>
            <button className={btn} onClick={() => act((a) => a.zoom(1.22), "Zoomed out")} aria-label="Zoom out">
              <Minus size={16} />
            </button>
            <button className={btn} onClick={() => act((a) => a.reset(), "View reset")} aria-label="Reset view">
              <Undo2 size={16} />
            </button>
          </div>
        ) : (
          <span />
        )}
        <button
          className="btn btn-gold pointer-events-auto"
          onClick={spray}
          disabled={spraying || (!fallback && !ready)}
          aria-label={fallback ? "Replay the spray on the still image" : "Spray the fragrance (replayable animation)"}
        >
          <Sparkles size={14} /> {spraying ? "Spraying…" : !fallback && !ready ? "Loading…" : "Spray"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
