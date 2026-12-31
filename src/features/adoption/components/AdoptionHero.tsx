import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { AdoptionIntro } from "@/features/adoption/data/adoption/adoption";
import type { LocalImage } from "@/types/media";

type AdoptionHeroProps = {
  hero: LocalImage;
  intro: AdoptionIntro;
};

export function AdoptionHero({ hero, intro }: AdoptionHeroProps) {
  return (
    <MediaFrame
      image={hero}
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
              {intro.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {intro.title}
            </Heading>
            <Text size="xl" tone="inverted">
              {intro.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
