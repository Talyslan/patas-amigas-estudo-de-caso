import type { Metadata } from "next";
import { NgoPage } from "@/features/ong/components/NgoPage/NgoPage";
import { ngoService, siteService } from "@/services";

export async function generateMetadata(): Promise<Metadata> {
  const [ngo, site] = await Promise.all([ngoService.getPageData(), siteService.getSite()]);

  return {
    title: `A ONG — ${site.name}`,
    description: ngo.content.description,
  };
}

export default function OngPage() {
  return <NgoPage />;
}
