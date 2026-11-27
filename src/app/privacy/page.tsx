import type { Metadata } from "next";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <Prose
      eyebrow="Privacy"
      title="Privacy notice"
      sections={[
        ["What we collect", "Nothing is sent to a server. Your cart, favourites and most recent simulated order are saved in your browser's local storage so they persist between visits."],
        ["Forms", "The checkout and contact forms are validated in your browser and never transmitted. Checkout never asks for payment details."],
        ["Cookies and analytics", "This demonstration sets no tracking cookies and uses no third-party analytics."],
        ["Your control", "Clear this site's data in your browser settings at any time to remove everything stored locally."],
      ]}
    />
  );
}
