import type { Metadata } from "next";
import { WellnessGuidePage } from "@/components/WellnessPages";

export const metadata: Metadata = {
  title: "Medication routines | Restamina",
  description: "A static guide to organizing medication instructions and preparing questions for your healthcare team.",
};

export default function MedicationGuidePage() {
  return <WellnessGuidePage slug="medication-alarm" />;
}
