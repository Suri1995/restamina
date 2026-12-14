import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./wellness.css";

export const metadata: Metadata = {
  title: "Restamina — Wellbeing, at your pace",
  description: "Explore fasting, nutrition, medication routines, hydration, fitness, meditation, yoga, and gym guides from Restamina.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans">{children}</body>
    </html>
  );
}
