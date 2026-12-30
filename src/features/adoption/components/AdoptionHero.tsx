import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { adoptionHero, adoptionIntro } from "@/features/adoption/data/adoption";

export function AdoptionHero() {
  return (
    <MediaFrame
      image={adoptionHero}
      layout="backdrop"
      minHeight="hero"
      rounded="none"
      overlay="strong"
      eager
      padding="none"
      align="center"
      underHeader
      hoverZoom
      sizes="100vw"
    >
      <Container>
        <MotionReveal immediate direction="left">
          <Stack gap="lg">
            <Text
              as="span"
              size="sm"
              weight="bold"
              tone="inverted"
              transform="uppercase"
              tracking="eyebrow"
            >
              {adoptionIntro.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {adoptionIntro.title}
            </Heading>
            <Text size="xl" tone="inverted">
              {adoptionIntro.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
