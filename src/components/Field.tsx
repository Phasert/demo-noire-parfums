"use client";

import { forwardRef, useId, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; as?: "input" | "textarea" };

export const Field = forwardRef<HTMLInputElement & HTMLTextAreaElement, Props>(function Field({ label, error, as = "input", ...rest }, ref) {
  const id = useId();
  const common = {
    id,
    ref,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-err` : undefined,
    className: `field ${as === "textarea" ? "min-h-36" : ""}`,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-ivory/80">
        {label}
      </label>
      {as === "textarea" ? (
        <textarea {...common} {...(rest as unknown as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input {...common} {...rest} />
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-[#e58b8b]">
          {error}
        </p>
      )}
    </div>
  );
});
