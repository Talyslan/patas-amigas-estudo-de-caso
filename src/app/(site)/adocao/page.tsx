import type { Metadata } from "next";
import { AdoptionPage } from "@/features/adoption/components/AdoptionPage/AdoptionPage";
import { adoptionIntro } from "@/features/adoption/data/adoption/adoption";

export const metadata: Metadata = {
  title: "Como adotar — Patas Amigas",
  description: adoptionIntro.description,
};

export default function Page() {
  return <AdoptionPage />;
}
