import type { Metadata } from "next";
import { WellnessOverviewPage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Wellness library | Restamina",
  description: "Browse static Restamina guides for medication routines, food, hydration, fitness, meditation, yoga, and gym training.",
};

export default function WellnessPage() {
  return <WellnessOverviewPage />;
}
