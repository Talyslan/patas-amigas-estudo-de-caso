import type { Metadata } from "next";
import { HomePage } from "@/features/home/components/HomePage";
import { siteMetadata } from "@/features/shell/data/site";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
};

export default function Page() {
  return <HomePage />;
}
