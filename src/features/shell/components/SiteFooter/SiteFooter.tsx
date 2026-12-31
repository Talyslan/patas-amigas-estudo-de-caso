import { Heart, PawPrint } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Divider } from "@/components/ui/primitives/Divider";
import { FooterShell } from "@/components/ui/primitives/FooterShell";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { FooterColumns } from "@/features/shell/components/FooterColumns";
import { FooterCredit } from "@/features/shell/components/FooterCredit";
import { FooterStatement } from "@/features/shell/components/FooterStatement";
import type { SiteChrome } from "@/services/SiteService";

type SiteFooterProps = {
  chrome: SiteChrome;
};

export function SiteFooter({ chrome }: SiteFooterProps) {
  const { site, footer } = chrome;

  return (
    <FooterShell tone="dark" contained={false} spacing="none">
      <Section tone="dark" spacing="compact">
        <Container>
          <Stack gap="lg">
            <FooterStatement statement={footer.statement} />
            <Stack gap="lg">
              <Link href={site.brand.href} variant="subtle" tone="dark" size="lg">
                <Stack direction="row" gap="sm" align="center">
                  <Text as="span" size="lg" tone="clayLight" ariaHidden>
                    <PawPrint size={28} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="lg" weight="semibold" tone="inverted">
                    {site.brand.label}
                  </Text>
                </Stack>
              </Link>
              <FooterColumns chrome={chrome} />
            </Stack>
            <Divider tone="inverted" />
            <Stack gap="md">
              <Stack direction="responsive" justify="between" align="center" gap="md">
                <Stack direction="row" align="center" gap="sm">
                  <Text as="span" tone="clayLight" ariaHidden>
                    <PawPrint size={24} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="md" weight="semibold" tone="inverted">
                    {site.brand.label}
                  </Text>
                </Stack>
                <Stack direction="row" align="center" gap="sm">
                  <Text as="span" size="sm" tone="invertedMuted">
                    {site.closing.prefix}
                  </Text>
                  <Text as="span" tone="clayLight" ariaHidden>
                    <Heart size={16} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="sm" tone="invertedMuted">
                    {site.closing.suffix}
                  </Text>
                </Stack>
              </Stack>
              <Stack direction="responsive" justify="between" align="center" gap="sm">
                <Text as="span" size="xs" tone="invertedMuted">
                  {site.copyright}
                </Text>
                <FooterCredit credit={footer.credit} />
              </Stack>
              <Text as="p" size="xs" tone="invertedMuted">
                {footer.studyNotice}
              </Text>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </FooterShell>
  );
}
