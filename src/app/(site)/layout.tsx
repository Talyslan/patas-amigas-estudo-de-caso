import { Main } from "@/components/ui/primitives/Main";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand/SiteLocationBand";

type SiteLayoutProps = {
  children: React.ReactNode;
};

const brand = { href: "/", label: "Patas Amigas" };
const primaryNav = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];
const headerCta = { href: "/caes", label: "Adotar agora" };

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <SiteHeaderNav brand={brand} primaryNav={primaryNav} headerCta={headerCta} />
      <Main>{children}</Main>
      <SiteLocationBand />
      <SiteFooter />
    </>
  );
}
