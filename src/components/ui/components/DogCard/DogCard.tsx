import type { ReactNode } from "react";
import type { Dog } from "@/types/dog";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Overlay } from "@/components/ui/primitives/Overlay";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { DogCardDetails } from "@/components/ui/components/DogCardDetails/DogCardDetails";
import { DogPhotoCarousel } from "@/components/ui/components/DogPhotoCarousel/DogPhotoCarousel";

type DogCardProps = {
  dog: Dog;
  href: string;
  favoriteAction?: ReactNode;
  adoptAction?: ReactNode;
  linkIcon?: ReactNode;
  delay?: number;
  compact?: boolean;
  layout?: "vertical" | "featured";
};

const carouselSizes = "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw";
const compactSizes = "(min-width: 768px) 20vw, 50vw";

export function DogCard({
  dog,
  href,
  favoriteAction,
  adoptAction,
  linkIcon,
  delay = 0,
  compact = false,
  layout = "vertical",
}: DogCardProps) {
  const primaryPhoto = dog.photos[0];
  const featured = layout === "featured" && !compact;
  const media = compact ? (
    primaryPhoto ? (
      <MediaFrame
        image={primaryPhoto}
        ratio="landscape"
        rounded="card"
        overlay="soft"
        hoverZoom
        sizes={compactSizes}
      />
    ) : null
  ) : (
    <DogPhotoCarousel
      photos={dog.photos}
      label={`Fotos de ${dog.name}`}
      sizes={carouselSizes}
      ratio={featured ? "square" : "portrait"}
      overlay="soft"
      controls
      counter
      controlsPlacement={featured ? "overlay" : "below"}
      rounded={featured ? "none" : "card"}
      hoverZoom
    />
  );
  const details = (
    <DogCardDetails
      dog={dog}
      href={href}
      adoptAction={adoptAction}
      linkIcon={linkIcon}
      compact={compact}
    />
  );

  return (
    <MotionReveal fill delay={delay}>
      <Paper
        as="article"
        tone="default"
        padding={featured ? "none" : "md"}
        hover="lift"
        position="relative"
        height="full"
        overflow={featured ? "hidden" : "visible"}
      >
        {favoriteAction ? <Overlay placement="top-end">{favoriteAction}</Overlay> : null}
        {featured ? (
          <Stack gap="none" height="full">
            {media}
            <Stack padding="md" grow>
              {details}
            </Stack>
          </Stack>
        ) : (
          <Stack gap="md" height="full">
            {media}
            {details}
          </Stack>
        )}
      </Paper>
    </MotionReveal>
  );
}
