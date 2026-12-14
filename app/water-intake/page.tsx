import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Water and hydration | Restamina",
  description: "A static hydration guide with practical cues and a reminder that fluid needs vary from person to person.",
};

export default function WaterIntakePage() {
  return <WellnessGuidePage slug="water-intake" />;
}
