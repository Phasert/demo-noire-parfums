import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "NOIRÉ PARFUMS — Wear the Presence", template: "%s · NOIRÉ PARFUMS" },
  description: "A fictional fine fragrance house and portfolio demo by RS Technology Group.",
};

export const viewport: Viewport = { themeColor: "#0B0B0D" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="min-h-full antialiased">
      <body className="bg-background text-foreground">
        <div className="bg-burgundy px-4 py-1.5 text-center text-[0.65rem] uppercase tracking-[0.2em] text-ivory/90">
          Fictional demonstration store · No real products, payments or orders
        </div>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
