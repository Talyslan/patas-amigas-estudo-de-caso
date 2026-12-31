import { Main } from "@/components/ui/primitives/Main";
import { Stack } from "@/components/ui/primitives/Stack";
import { NotFoundDocumentTitle } from "@/features/shell/components/NotFoundDocumentTitle";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage/NotFoundPage";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand/SiteLocationBand";
import { siteService } from "@/services";

export default async function NotFound() {
  const [chrome, notFound] = await Promise.all([
    siteService.getChrome(),
    siteService.getNotFound(),
  ]);

  return (
    <Stack gap="none">
      <NotFoundDocumentTitle
        siteTitle={notFound.siteTitle}
        dogNotFoundTitle={notFound.dogNotFoundTitle}
      />
      <SiteHeaderNav
        brand={chrome.site.brand}
        primaryNav={chrome.navigation.primaryNav}
        headerCta={chrome.navigation.headerCta}
      />
      <Main>
        <NotFoundPage copy={notFound.copy} image={notFound.image} />
      </Main>
      <SiteLocationBand contact={chrome.contact} />
      <SiteFooter chrome={chrome} />
    </Stack>
  );
}
