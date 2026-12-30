import type { Metadata } from "next";
import { NgoPage } from "@/features/ong/components/NgoPage";
import { ngoContent } from "@/features/ong/data/ngo";
import { siteName } from "@/features/shell/data/site";

export const metadata: Metadata = {
  title: `A ONG — ${siteName}`,
  description: ngoContent.description,
};

export default function OngPage() {
  return <NgoPage />;
}
