import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOIRÉ PARFUMS",
  description: "A fictional fine fragrance house and portfolio demo by RS Technology Group.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="min-h-full antialiased">
      <body className="bg-background text-foreground">{children}</body>
    </html>
  );
}
