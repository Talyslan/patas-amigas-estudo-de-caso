import type { ReactNode } from "react";
import { Main } from "@/components/ui/primitives/Main";
import { Stack } from "@/components/ui/primitives/Stack";
import { SiteFooter } from "@/features/shell/components/SiteFooter";
import { SiteHeaderNav } from "@/features/shell/components/SiteHeaderNav";
import { SiteLocationBand } from "@/features/shell/components/SiteLocationBand";

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <Stack gap="none">
      <SiteHeaderNav />
      <Main>{children}</Main>
      <SiteLocationBand />
      <SiteFooter />
    </Stack>
  );
}
