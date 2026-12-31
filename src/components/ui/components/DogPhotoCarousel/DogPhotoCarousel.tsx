import type { LocalImage } from "@/types/media";
import { Carousel } from "@/components/ui/primitives/Carousel/Carousel";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";

type DogPhotoCarouselProps = {
  photos: LocalImage[];
  label: string;
  sizes?: string;
  ratio?: "portrait" | "landscape" | "fiveFour" | "square";
  overlay?: "soft" | "card";
  controls?: boolean;
  counter?: boolean;
  controlsPlacement?: "below" | "overlay";
  rounded?: "card" | "none";
  hoverZoom?: boolean;
  eager?: boolean;
};

export function DogPhotoCarousel({
  photos,
  label,
  sizes,
  ratio = "portrait",
  overlay = "soft",
  controls = true,
  counter = true,
  controlsPlacement = "below",
  rounded = "card",
  hoverZoom = false,
  eager = false,
}: DogPhotoCarouselProps) {
  const items = photos.map((photo, index) => ({
    key: `${photo.src}-${index}`,
    content: (
      <MediaFrame
        image={photo}
        ratio={ratio}
        rounded={rounded}
        overlay={overlay}
        hoverZoom={hoverZoom}
        sizes={sizes}
        eager={eager && index === 0}
      />
    ),
  }));

  return (
    <Carousel
      items={items}
      label={label}
      perView="one"
      controls={controls}
      counter={counter}
      controlsPlacement={controlsPlacement}
      nested
    />
  );
}
