"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@/lib/zodResolver";
import { z } from "zod";
import { totals } from "@/lib/cart";
import { formatTTD } from "@/lib/products";
import { useHydrated, useShop } from "@/lib/store";
import { Row } from "./CartView";
import { Field } from "./Field";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().regex(/^[+\d][\d\s()-]{6,}$/, "Enter a valid phone number"),
  address: z.string().trim().min(5, "Enter a delivery address"),
  city: z.string().trim().min(2, "Enter a town or city"),
  delivery: z.enum(["standard", "express"]),
  acknowledge: z.literal(true, { error: "Please confirm you understand this is a simulation" }),
});
type Values = z.infer<typeof schema>;

function orderStamp() {
  const now = new Date();
  return { id: `NOIRE-DEMO-${now.getTime().toString(36).toUpperCase().slice(-6)}`, createdAt: now.toISOString() };
}

export function CheckoutForm() {
  const hydrated = useHydrated();
  const cart = useShop((s) => s.cart);
  const placeOrder = useShop((s) => s.placeOrder);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { delivery: "standard" } as Partial<Values> });
  const delivery = useWatch({ control, name: "delivery" }) ?? "standard";

  if (!hydrated) return <p className="text-muted">Loading…</p>;
  const t = totals(cart, delivery);
  if (!t.lines.length) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-3xl">There&apos;s nothing to check out.</p>
        <Link href="/shop" className="btn btn-gold mt-8">
          Browse the shop
        </Link>
      </div>
    );
  }

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 900)); // simulated processing
    placeOrder({
      ...orderStamp(),
      lines: t.lines.map((l) => ({ slug: l.slug, variantId: l.variantId, qty: l.qty, name: l.product.name, size: l.variant.size, price: l.variant.price })),
      subtotal: t.subtotal,
      shipping: t.shipping,
      vat: t.vat,
      total: t.total,
      customer: { name: v.name, email: v.email, city: v.city, delivery: v.delivery },
    });
    router.push("/checkout/confirmation");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <div className="space-y-10">
        <p role="note" className="border border-gold/50 bg-gold/5 p-4 text-sm text-ivory/85">
          <strong className="text-gold">Simulated checkout.</strong> This is a fictional demonstration store. No payment details are requested or
          collected, nothing is charged, and no order is delivered. Your details stay in this browser only.
        </p>
        <fieldset className="space-y-5">
          <legend className="eyebrow">Contact</legend>
          <Field label="Full name" error={errors.name?.message} {...register("name")} autoComplete="name" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email" type="email" error={errors.email?.message} {...register("email")} autoComplete="email" />
            <Field label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} autoComplete="tel" />
          </div>
        </fieldset>
        <fieldset className="space-y-5">
          <legend className="eyebrow">Delivery (fictional)</legend>
          <Field label="Street address" error={errors.address?.message} {...register("address")} autoComplete="street-address" />
          <Field label="Town / city" error={errors.city?.message} {...register("city")} autoComplete="address-level2" />
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ["standard", "Standard · 3–5 days", t.subtotal >= 1500 ? "Complimentary" : "TTD 45"],
                ["express", "Express · next day", "TTD 95"],
              ] as const
            ).map(([val, label, price]) => (
              <label key={val} className="flex cursor-pointer items-center justify-between border border-line p-4 has-[:checked]:border-gold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold">
                <span className="flex items-center gap-3">
                  <input type="radio" value={val} {...register("delivery")} className="accent-[#C6A76B]" />
                  {label}
                </span>
                <span className="text-sm text-muted">{price}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-4">
          <legend className="eyebrow">Payment</legend>
          <div className="border border-line p-5 text-sm text-ivory/75">
            <p className="font-display text-lg text-ivory">Demonstration payment</p>
            <p className="mt-2">No card or bank details are collected. Placing the order runs a local simulation and shows a fictional confirmation.</p>
          </div>
          <label className="flex items-start gap-3 text-sm">
            <input type="checkbox" {...register("acknowledge")} className="mt-1 h-4 w-4 accent-[#C6A76B]" aria-invalid={!!errors.acknowledge} aria-describedby="ack-err" />
            I understand this is a simulated order for a fictional store and nothing will be charged or shipped.
          </label>
          {errors.acknowledge && (
            <p id="ack-err" className="text-sm text-[#e58b8b]">
              {errors.acknowledge.message}
            </p>
          )}
        </fieldset>
      </div>
      <aside className="h-fit border border-line bg-panel p-6 lg:sticky lg:top-28" aria-label="Order summary">
        <h2 className="font-display text-2xl">Order summary</h2>
        <ul className="mt-5 space-y-2 text-sm">
          {t.lines.map((l) => (
            <li key={`${l.slug}-${l.variantId}`} className="flex justify-between gap-4 text-ivory/80">
              <span>
                {l.qty} × {l.product.name} {l.variant.size} ml
              </span>
              <span>{formatTTD(l.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-3 border-t border-line pt-4 text-sm">
          <Row k="Subtotal" v={formatTTD(t.subtotal)} />
          <Row k={`Delivery (${delivery})`} v={t.shipping === 0 ? "Complimentary" : formatTTD(t.shipping)} />
          <Row k="Includes VAT (12.5%)" v={formatTTD(t.vat)} />
          <div className="border-t border-line pt-3">
            <Row k="Total" v={formatTTD(t.total)} strong />
          </div>
        </dl>
        <button type="submit" className="btn btn-gold mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Simulating…" : "Place simulated order"}
        </button>
        {Object.keys(errors).length > 0 && (
          <p role="alert" className="mt-3 text-sm text-[#e58b8b]">
            Please correct the highlighted fields.
          </p>
        )}
      </aside>
    </form>
  );
}
