import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Gym and strength training | Restamina",
  description: "A static gym guide to equipment orientation, strength movement patterns, and building confidence.",
};

export default function GymPage() {
  return <WellnessGuidePage slug="gym" />;
}
