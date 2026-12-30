import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { ngoContent, ngoHero } from "@/features/ong/data/ngo";

export function NgoHero() {
  return (
    <MediaFrame
      image={ngoHero}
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
              {ngoContent.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {ngoContent.title}
            </Heading>
            <Text size="xl" tone="inverted">
              {ngoContent.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
