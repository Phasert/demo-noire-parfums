"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@/lib/zodResolver";
import { Field } from "./Field";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.email("Enter a valid email address"),
  topic: z.enum(["product", "order", "press", "other"]),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1000, "Keep it under 1000 characters"),
});
type Values = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { topic: "product" } });

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 700));
    setSent(v.name.split(" ")[0]);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <p role="note" className="border border-gold/50 bg-gold/5 p-4 text-sm">
        <strong className="text-gold">Demo form.</strong> Submissions are simulated in your browser — no message is sent or stored.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} {...register("name")} autoComplete="name" />
        <Field label="Email" type="email" error={errors.email?.message} {...register("email")} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="topic" className="mb-2 block text-sm text-ivory/80">
          Topic
        </label>
        <select id="topic" {...register("topic")} className="field bg-obsidian">
          <option value="product">Fragrance advice</option>
          <option value="order">A simulated order</option>
          <option value="press">Press &amp; partnerships</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <Field as="textarea" label="Message" error={errors.message?.message} {...register("message")} />
      <button type="submit" className="btn btn-gold" disabled={isSubmitting}>
        {isSubmitting ? "Sending (simulated)…" : "Send message"}
      </button>
      <div aria-live="polite">
        {sent && (
          <p className="border border-gold p-4 text-sm">
            Thank you, {sent}. Your message was <strong>simulated</strong> successfully — in a real store our concierge would reply within two
            working days. Nothing was actually sent.
          </p>
        )}
      </div>
    </form>
  );
}
