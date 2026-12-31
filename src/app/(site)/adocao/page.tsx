import type { Metadata } from "next";
import { AdoptionPage } from "@/features/adoption/components/AdoptionPage/AdoptionPage";
import { adoptionService, siteService } from "@/services";

export async function generateMetadata(): Promise<Metadata> {
  const [adoption, site] = await Promise.all([
    adoptionService.getPageData(),
    siteService.getSite(),
  ]);

  return {
    title: `Como adotar — ${site.name}`,
    description: adoption.intro.description,
  };
}

export default function AdocaoPage() {
  return <AdoptionPage />;
}
