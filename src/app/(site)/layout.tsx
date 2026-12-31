import type { ReactNode } from "react";
import { Main } from "@/components/ui/primitives/Main";
import { Stack } from "@/components/ui/primitives/Stack";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand/SiteLocationBand";
import { siteService } from "@/services";

type SiteLayoutProps = {
  children: ReactNode;
};

export default async function SiteLayout({ children }: SiteLayoutProps) {
  const chrome = await siteService.getChrome();

  return (
    <Stack gap="none">
      <SiteHeaderNav
        brand={chrome.site.brand}
        primaryNav={chrome.navigation.primaryNav}
        headerCta={chrome.navigation.headerCta}
      />
      <Main>{children}</Main>
      <SiteLocationBand contact={chrome.contact} />
      <SiteFooter chrome={chrome} />
    </Stack>
  );
}
