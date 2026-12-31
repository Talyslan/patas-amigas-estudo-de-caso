import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { bodyFont, displayFont } from "@/app/fonts";
import { RootDocument } from "@/components/ui/primitives/RootDocument";
import { SmoothScroll } from "@/components/ui/primitives/SmoothScroll/SmoothScroll";
import { siteService } from "@/services";

export async function generateMetadata(): Promise<Metadata> {
  return siteService.getMetadata();
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument fontVariables={`${displayFont.variable} ${bodyFont.variable}`}>
      <SmoothScroll />
      {children}
    </RootDocument>
  );
}
