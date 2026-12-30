import { Main } from "@/components/ui/primitives/Main";
import { Stack } from "@/components/ui/primitives/Stack";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage";
import { SiteFooter } from "@/features/shell/components/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand";

export default function NotFound() {
  return (
    <Stack gap="none">
      <SiteHeaderNav />
      <Main>
        <NotFoundPage />
      </Main>
      <SiteLocationBand />
      <SiteFooter />
    </Stack>
  );
}
