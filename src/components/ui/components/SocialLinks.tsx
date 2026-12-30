import type { ReactNode } from "react";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Nav } from "@/components/ui/primitives/Nav";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

type SocialLinkItem = {
  label: string;
  href: string;
  handle?: string;
  icon: ReactNode;
};

type SocialLinksProps = {
  links: SocialLinkItem[];
  ariaLabel: string;
  tone?: "light" | "dark";
};

export function SocialLinks({ links, ariaLabel, tone = "light" }: SocialLinksProps) {
  const labelTone = tone === "dark" ? "inverted" : "default";
  const handleTone = tone === "dark" ? "invertedMuted" : "muted";
  const iconTone = tone === "dark" ? "clayLight" : "default";
  return (
    <Nav ariaLabel={ariaLabel}>
      <Stack direction="row" gap="sm" align="center" wrap>
        {links.map((link) => (
          <Anchor
            key={link.href}
            href={link.href}
            variant="subtle"
            tone={tone}
            external
            ariaLabel={`${link.label}${link.handle ? ` (${link.handle})` : ""} (abre em nova aba)`}
          >
            <Stack direction="row" gap="xs" align="center">
              <Text as="span" tone={iconTone} ariaHidden>
                {link.icon}
              </Text>
              <Text as="span" size="sm" weight="semibold" tone={labelTone}>
                {link.label}
              </Text>
              {link.handle ? (
                <Text as="span" size="xs" tone={handleTone} wrap="breakWords">
                  {link.handle}
                </Text>
              ) : null}
            </Stack>
          </Anchor>
        ))}
      </Stack>
    </Nav>
  );
}
