import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Meditation and stillness | Restamina",
  description: "A gentle static introduction to mindfulness, stillness, and a short grounding practice.",
};

export default function MeditationPage() {
  return <WellnessGuidePage slug="meditation" />;
}
