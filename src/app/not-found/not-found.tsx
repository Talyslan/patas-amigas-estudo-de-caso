import { Main } from "@/components/ui/primitives/Main";
import { RootDocument } from "@/components/ui/primitives/RootDocument";
import { NotFoundDocumentTitle } from "@/features/shell/components/NotFoundDocumentTitle";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage/NotFoundPage";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand/SiteLocationBand";
import { bodyFont, displayFont } from "../fonts";
import "../globals.css";

const brand = { href: "/", label: "Patas Amigas" };
const primaryNav = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];
const headerCta = { href: "/caes", label: "Adotar agora" };

export default function NotFound() {
  return (
    <RootDocument fontVariables={`${displayFont.variable} ${bodyFont.variable}`}>
      <NotFoundDocumentTitle
        siteTitle="Patas Amigas — ONG de adoção de cães"
        dogNotFoundTitle="Cão não encontrado — Patas Amigas"
      />
      <SiteHeaderNav brand={brand} primaryNav={primaryNav} headerCta={headerCta} />
      <Main>
        <NotFoundPage />
      </Main>
      <SiteLocationBand />
      <SiteFooter />
    </RootDocument>
  );
}
