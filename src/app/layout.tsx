import type { Metadata } from "next";
import { SmoothScroll } from "@/components/ui/primitives/SmoothScroll/SmoothScroll";
import { RootDocument } from "@/components/ui/primitives/RootDocument";
import { bodyFont, displayFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patas Amigas — ONG de adoção de cães",
  description:
    "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootDocument fontVariables={`${displayFont.variable} ${bodyFont.variable}`}>
      <SmoothScroll />
      {children}
    </RootDocument>
  );
}
