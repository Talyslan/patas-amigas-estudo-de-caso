import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { SiteNotFoundData } from "@/services/SiteService";

type NotFoundPageProps = {
  copy: SiteNotFoundData["copy"];
  image: SiteNotFoundData["image"];
};

export function NotFoundPage({ copy, image }: NotFoundPageProps) {
  return (
    <Section tone="plain" spacing="xl">
      <Container>
        <SplitLayout
          mediaSide="left"
          ratio="wide"
          align="center"
          media={
            <MediaFrame
              image={image}
              ratio="landscape"
              hoverZoom
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          }
        >
          <MotionReveal direction="right">
            <Stack gap="lg">
              <Text
                as="span"
                size="sm"
                weight="bold"
                tone="accent"
                transform="uppercase"
                tracking="eyebrow"
              >
                {copy.eyebrow}
              </Text>
              <Heading level={1}>{copy.title}</Heading>
              <Text size="xl" tone="muted">
                {copy.description}
              </Text>
              <Stack direction="responsive" gap="md" align="center" wrap>
                <Link href={copy.primaryCta.href} variant="primary" size="lg">
                  {copy.primaryCta.label}
                </Link>
                <Link href={copy.secondaryCta.href} variant="outline" size="lg">
                  {copy.secondaryCta.label}
                </Link>
              </Stack>
            </Stack>
          </MotionReveal>
        </SplitLayout>
      </Container>
    </Section>
  );
}
