import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { notFoundCopy, notFoundImage } from "@/features/shell/data/site";

export function NotFoundPage() {
  return (
    <Section tone="plain" spacing="xl">
      <Container>
        <SplitLayout
          mediaSide="left"
          ratio="wide"
          align="center"
          media={
            <MediaFrame
              image={notFoundImage}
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
                {notFoundCopy.eyebrow}
              </Text>
              <Heading level={1}>{notFoundCopy.title}</Heading>
              <Text size="xl" tone="muted">
                {notFoundCopy.description}
              </Text>
              <Stack direction="responsive" gap="md" align="center" wrap>
                <Link href={notFoundCopy.primaryCta.href} variant="primary" size="lg">
                  {notFoundCopy.primaryCta.label}
                </Link>
                <Link href={notFoundCopy.secondaryCta.href} variant="outline" size="lg">
                  {notFoundCopy.secondaryCta.label}
                </Link>
              </Stack>
            </Stack>
          </MotionReveal>
        </SplitLayout>
      </Container>
    </Section>
  );
}
