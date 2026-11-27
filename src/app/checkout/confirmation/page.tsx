import type { Metadata } from "next";
import { Confirmation } from "@/components/Confirmation";

export const metadata: Metadata = { title: "Order confirmation (simulated)" };

export default function ConfirmationPage() {
  return (
    <div className="px-5 py-16 md:py-24">
      <Confirmation />
    </div>
  );
}
