import { Heart, PawPrint } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/primitives/Container";
import { Divider } from "@/components/ui/primitives/Divider";
import { FooterShell } from "@/components/ui/primitives/FooterShell";
import { Link } from "@/components/ui/primitives/Link";
import { Section } from "@/components/ui/primitives/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { FooterColumns } from "@/features/shell/components/FooterColumns";
import { FooterCredit } from "@/features/shell/components/FooterCredit";
import { FooterStatement } from "@/features/shell/components/FooterStatement";
import { footerStudyNotice } from "@/features/shell/data/footer";
import { siteBrand, siteClosing, siteCopyright } from "@/features/shell/data/site";

export function SiteFooter() {
  return (
    <FooterShell tone="dark" contained={false} spacing="none">
      <Section tone="dark" spacing="compact">
        <Container>
          <Stack gap="lg">
            <FooterStatement />
            <Stack gap="lg">
              <Link href={siteBrand.href} variant="subtle" tone="dark" size="lg">
                <Stack direction="row" gap="sm" align="center">
                  <Text as="span" size="lg" tone="clayLight" ariaHidden>
                    <PawPrint size={28} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="lg" weight="semibold" tone="inverted">
                    {siteBrand.label}
                  </Text>
                </Stack>
              </Link>
              <FooterColumns />
            </Stack>
            <Divider tone="inverted" />
            <Stack gap="md">
              <Stack direction="responsive" justify="between" align="center" gap="md">
                <Stack direction="row" align="center" gap="sm">
                  <Text as="span" tone="clayLight" ariaHidden>
                    <PawPrint size={24} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="md" weight="semibold" tone="inverted">
                    {siteBrand.label}
                  </Text>
                </Stack>
                <Stack direction="row" align="center" gap="sm">
                  <Text as="span" size="sm" tone="invertedMuted">
                    {siteClosing.prefix}
                  </Text>
                  <Text as="span" tone="clayLight" ariaHidden>
                    <Heart size={16} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="sm" tone="invertedMuted">
                    {siteClosing.suffix}
                  </Text>
                </Stack>
              </Stack>
              <Stack direction="responsive" justify="between" align="center" gap="sm">
                <Text as="span" size="xs" tone="invertedMuted">
                  {siteCopyright}
                </Text>
                <FooterCredit />
              </Stack>
              <Text as="p" size="xs" tone="invertedMuted">
                {footerStudyNotice}
              </Text>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </FooterShell>
  );
}
