"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type CartLine = { slug: string; variantId: string; qty: number };

export type Order = {
  id: string;
  createdAt: string;
  lines: (CartLine & { name: string; size: number; price: number })[];
  subtotal: number;
  shipping: number;
  vat: number;
  total: number;
  customer: { name: string; email: string; city: string; delivery: string };
};

type ShopState = {
  cart: CartLine[];
  favourites: string[];
  lastOrder: Order | null;
  cartOpen: boolean;
  add: (slug: string, variantId: string, qty?: number) => void;
  setQty: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  toggleFavourite: (slug: string) => void;
  placeOrder: (order: Order) => void;
  setCartOpen: (open: boolean) => void;
};

const MAX_QTY = 10;

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      favourites: [],
      lastOrder: null,
      cartOpen: false,
      add: (slug, variantId, qty = 1) =>
        set((s) => {
          const existing = s.cart.find((l) => l.slug === slug && l.variantId === variantId);
          if (existing) {
            return {
              cart: s.cart.map((l) =>
                l === existing ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
              ),
            };
          }
          return { cart: [...s.cart, { slug, variantId, qty: Math.min(MAX_QTY, qty) }] };
        }),
      setQty: (slug, variantId, qty) =>
        set((s) => ({
          cart:
            qty <= 0
              ? s.cart.filter((l) => !(l.slug === slug && l.variantId === variantId))
              : s.cart.map((l) =>
                  l.slug === slug && l.variantId === variantId
                    ? { ...l, qty: Math.min(MAX_QTY, qty) }
                    : l,
                ),
        })),
      remove: (slug, variantId) =>
        set((s) => ({
          cart: s.cart.filter((l) => !(l.slug === slug && l.variantId === variantId)),
        })),
      clear: () => set({ cart: [] }),
      toggleFavourite: (slug) =>
        set((s) => ({
          favourites: s.favourites.includes(slug)
            ? s.favourites.filter((f) => f !== slug)
            : [...s.favourites, slug],
        })),
      placeOrder: (order) => set({ lastOrder: order, cart: [] }),
      setCartOpen: (open) => set({ cartOpen: open }),
    }),
    {
      name: "noire-shop-demo",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ cart: s.cart, favourites: s.favourites, lastOrder: s.lastOrder }),
    },
  ),
);

export { MAX_QTY };

const noop = () => () => {};
/** true only on the client after hydration — avoids SSR mismatches for persisted state */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
