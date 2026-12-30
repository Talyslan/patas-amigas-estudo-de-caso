import type { Metadata } from "next";
import { AdoptionPage } from "@/features/adoption/components/AdoptionPage";
import { adoptionIntro } from "@/features/adoption/data/adoption";
import { siteName } from "@/features/shell/data/site";

export const metadata: Metadata = {
  title: `Como adotar — ${siteName}`,
  description: adoptionIntro.description,
};

export default function AdocaoPage() {
  return <AdoptionPage />;
}
