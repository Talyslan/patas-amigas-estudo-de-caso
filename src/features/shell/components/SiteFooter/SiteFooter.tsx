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

const siteName = "Patas Amigas";

export function SiteFooter() {
  return (
    <FooterShell tone="dark" contained={false} spacing="none">
      <Section tone="dark" spacing="compact">
        <Container>
          <Stack gap="lg">
            <FooterStatement />
            <Stack gap="lg">
              <Link href="/" variant="subtle" tone="dark" size="lg">
                <Stack direction="row" gap="sm" align="center">
                  <Text as="span" size="lg" tone="clayLight" ariaHidden>
                    <PawPrint size={28} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="lg" weight="semibold" tone="inverted">
                    {siteName}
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
                    {siteName}
                  </Text>
                </Stack>
                <Stack direction="row" align="center" gap="sm">
                  <Text as="span" size="sm" tone="invertedMuted">
                    Feito com
                  </Text>
                  <Text as="span" tone="clayLight" ariaHidden>
                    <Heart size={16} weight="fill" aria-hidden="true" />
                  </Text>
                  <Text as="span" size="sm" tone="invertedMuted">
                    para quem adota
                  </Text>
                </Stack>
              </Stack>
              <Stack direction="responsive" justify="between" align="center" gap="sm">
                <Text as="span" size="xs" tone="invertedMuted">
                  © 2026 Patas Amigas
                </Text>
                <FooterCredit />
              </Stack>
              <Text as="p" size="xs" tone="invertedMuted">
                Projeto de estudo — não é real. Estudo de caso inspirado em https://www.patasamigas.org.br/.
              </Text>
            </Stack>
          </Stack>
        </Container>
      </Section>
    </FooterShell>
  );
}
