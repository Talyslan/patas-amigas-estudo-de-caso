import type { Metadata } from "next";
import { HomePage } from "@/features/home/components/HomePage/HomePage";
import { siteService } from "@/services";

export async function generateMetadata(): Promise<Metadata> {
  return siteService.getMetadata();
}

export default function Page() {
  return <HomePage />;
}
