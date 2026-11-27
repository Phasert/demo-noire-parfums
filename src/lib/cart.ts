import { FREE_SHIPPING_OVER, SHIPPING, VAT_RATE, getProduct } from "./products";
import type { CartLine } from "./store";

export function resolveLines(cart: CartLine[]) {
  return cart.flatMap((l) => {
    const product = getProduct(l.slug);
    const variant = product?.variants.find((v) => v.id === l.variantId);
    if (!product || !variant) return [];
    return [{ ...l, product, variant, lineTotal: variant.price * l.qty }];
  });
}

export function totals(cart: CartLine[], delivery: "standard" | "express" = "standard") {
  const lines = resolveLines(cart);
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const shipping =
    subtotal === 0 ? 0 : delivery === "express" ? SHIPPING.express : subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING.standard;
  // prices are VAT-inclusive; show the included VAT portion
  const vat = Math.round((subtotal - subtotal / (1 + VAT_RATE)) * 100) / 100;
  return { lines, subtotal, shipping, vat, total: subtotal + shipping, count: lines.reduce((s, l) => s + l.qty, 0) };
}
