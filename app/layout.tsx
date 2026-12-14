import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restamina — Find your rhythm",
  description: "A thoughtful, evidence-aware guide to everyday wellbeing, flexible fasting rhythms, and nourishing food.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans">{children}</body>
    </html>
  );
}
