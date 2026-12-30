import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { homeCta } from "@/features/home/data/home";
import { adoptionWhatsAppHref } from "@/lib/whatsapp";

export function HomeCta() {
  return (
    <MediaFrame
      image={homeCta.image}
      layout="backdrop"
      minHeight="cta"
      rounded="none"
      overlay="strong"
      padding="xl"
      align="center"
      sizes="100vw"
    >
      <Container>
        <MotionReveal>
          <Stack gap="lg" align="center">
            <Heading level={2} tone="inverted" align="center">
              {homeCta.title}
            </Heading>
            <Text size="xl" tone="inverted" align="center">
              {homeCta.description}
            </Text>
            <Stack direction="responsive" gap="md" align="center" wrap>
              <Anchor href={adoptionWhatsAppHref()} variant="primary" size="lg" external>
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                {homeCta.primaryCta.label}
              </Anchor>
              <Link href={homeCta.secondaryCta.href} variant="outline" tone="dark" size="lg">
                {homeCta.secondaryCta.label}
              </Link>
            </Stack>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
