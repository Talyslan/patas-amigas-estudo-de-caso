import type { ReactNode } from "react";
import type { NavLink } from "@/types/navigation";
import {
  HeaderShell,
  type HeaderSurface,
} from "@/components/ui/primitives/HeaderShell/HeaderShell";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { NavList } from "@/components/ui/components/NavList/NavList";

type SiteHeaderProps = {
  brand: NavLink;
  brandIcon?: ReactNode;
  links: NavLink[];
  activeHref?: string;
  cta: NavLink;
  menuTrigger?: ReactNode;
  panel?: ReactNode;
  surface?: HeaderSurface;
  tone?: "light" | "dark";
};

export function SiteHeader({
  brand,
  brandIcon,
  links,
  activeHref,
  cta,
  menuTrigger,
  panel,
  surface,
  tone = "light",
}: SiteHeaderProps) {
  const brandTextTone = tone === "dark" ? "inverted" : "default";
  return (
    <HeaderShell panel={panel} surface={surface}>
      <Stack direction="row" justify="between" align="center" height="header">
        <Link href={brand.href} variant="subtle" size="lg" tone={tone}>
          <Stack direction="row" gap="sm" align="center">
            {brandIcon ? (
              <Text as="span" size="lg" tone={brandTextTone} ariaHidden>
                {brandIcon}
              </Text>
            ) : null}
            <Text
              as="span"
              size="lg"
              weight="bold"
              tone={brandTextTone}
              transform="uppercase"
              tracking="wide"
            >
              {brand.label}
            </Text>
          </Stack>
        </Link>
        <Stack direction="row" gap="md" align="center">
          <Stack hideOnMobile direction="row" gap="md" align="center">
            <NavList
              links={links}
              ariaLabel="Navegação principal"
              activeHref={activeHref}
              tone={tone}
            />
            <Link href={cta.href} variant="primary" size="sm">
              {cta.label}
            </Link>
          </Stack>
          {menuTrigger}
        </Stack>
      </Stack>
    </HeaderShell>
  );
}
