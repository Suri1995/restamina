import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Everyday fitness | Restamina",
  description: "A flexible, static introduction to everyday movement, strength, mobility, and rest.",
};

export default function FitnessPage() {
  return <WellnessGuidePage slug="fitness" />;
}
