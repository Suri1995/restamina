import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Flexible diet plans | Restamina",
  description: "Explore a flexible, general meal-planning guide focused on nourishing foods and sustainable routines.",
};

export default function DietPlansPage() {
  return <WellnessGuidePage slug="diet-plans" />;
}
