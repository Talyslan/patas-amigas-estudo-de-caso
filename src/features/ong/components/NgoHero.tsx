import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { NgoContent } from "@/features/ong/data/ngo/ngo";
import type { LocalImage } from "@/types/media";

type NgoHeroProps = {
  hero: LocalImage;
  content: NgoContent;
};

export function NgoHero({ hero, content }: NgoHeroProps) {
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
              {content.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {content.title}
            </Heading>
            <Text size="xl" tone="inverted">
              {content.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
