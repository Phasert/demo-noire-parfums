import type { Metadata } from "next";
import { Prose } from "@/components/Prose";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <Prose
      eyebrow="Terms"
      title="Terms of use"
      sections={[
        ["A fictional store", "NOIRÉ PARFUMS and its six fragrances are fictional and exist only as a portfolio demonstration by RS Technology Group."],
        ["No sales", "No contract of sale is formed. Simulated orders carry no obligation, payment or delivery. Prices are fictional and shown in TTD."],
        ["Advertising", "The film and imagery are aspirational, fictional advertising. They do not claim that any fragrance changes appearance, clothing or how others behave."],
        ["Content", "All imagery, animation and copy on this site are original works created for this demonstration."],
      ]}
    />
  );
}
