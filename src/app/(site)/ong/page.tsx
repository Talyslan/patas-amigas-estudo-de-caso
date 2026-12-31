import type { Metadata } from "next";
import { NgoPage } from "@/features/ong/components/NgoPage/NgoPage";
import { ngoContent } from "@/features/ong/data/ngo/ngo";

export const metadata: Metadata = {
  title: "A ONG — Patas Amigas",
  description: ngoContent.description,
};

export default function Page() {
  return <NgoPage />;
}
