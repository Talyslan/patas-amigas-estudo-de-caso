import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import type { DogListingBanner as DogListingBannerData } from "@/features/dogs/data/dog-copy";

type DogListingBannerProps = {
  banner: DogListingBannerData;
};

export function DogListingBanner({ banner }: DogListingBannerProps) {
  return (
    <MediaFrame
      image={banner.image}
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
              {banner.eyebrow}
            </Text>
            <Heading level={1} tone="inverted">
              {banner.title}
            </Heading>
            <Text size="lg" tone="inverted">
              {banner.description}
            </Text>
          </Stack>
        </MotionReveal>
      </Container>
    </MediaFrame>
  );
}
