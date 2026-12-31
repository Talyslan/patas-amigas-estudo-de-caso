import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { HomeCta as HomeCtaData } from "@/features/home/data/home/home";
import { adoptionWhatsAppHref } from "@/lib/whatsapp/whatsapp";

type HomeCtaProps = {
  cta: HomeCtaData;
};

export function HomeCta({ cta }: HomeCtaProps) {
  return (
    <MediaFrame
      image={cta.image}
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
              {cta.title}
            </Heading>
            <Text size="xl" tone="inverted" align="center">
              {cta.description}
            </Text>
            <Stack direction="responsive" gap="md" align="center" wrap>
              <Anchor href={adoptionWhatsAppHref()} variant="primary" size="lg" external>
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                {cta.primaryCta.label}
              </Anchor>
              <Link href={cta.secondaryCta.href} variant="outline" tone="dark" size="lg">
                {cta.secondaryCta.label}
              </Link>
            </Stack>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
