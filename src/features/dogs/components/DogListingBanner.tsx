import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { dogListingBanner } from "@/features/dogs/data/dogs";

export function DogListingBanner() {
  return (
    <MediaFrame
      image={dogListingBanner.image}
      layout="backdrop"
      minHeight="banner"
      rounded="none"
      overlay="strong"
      eager
      padding="none"
      align="center"
      underHeader
      sizes="100vw"
    >
      <Container>
        <MotionReveal immediate direction="left">
          <Stack gap="sm">
            <Text
              as="span"
              size="sm"
              weight="bold"
              tone="inverted"
              transform="uppercase"
              tracking="eyebrow"
            >
              {dogListingBanner.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {dogListingBanner.title}
            </Heading>
            <Text size="lg" tone="inverted">
              {dogListingBanner.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
