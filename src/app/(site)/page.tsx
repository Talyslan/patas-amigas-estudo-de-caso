import type { Metadata } from "next";
import { HomePage } from "@/features/home/components/HomePage/HomePage";

export const metadata: Metadata = {
  title: "Patas Amigas — ONG de adoção de cães",
  description:
    "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.",
};

export default function Page() {
  return <HomePage />;
}
