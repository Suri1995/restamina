import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Yoga for a steady start | Restamina",
  description: "A static, adaptable introduction to comfortable yoga movement and accessible variations.",
};

export default function YogaPage() {
  return <WellnessGuidePage slug="yoga" />;
}
