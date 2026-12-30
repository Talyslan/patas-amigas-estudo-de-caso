import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { DogCard } from "@/components/ui/components/DogCard";
import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Carousel } from "@/components/ui/primitives/Carousel";
import { Stack } from "@/components/ui/primitives/Stack";
import { dogDetailCopy } from "@/features/dogs/data/dogs";
import type { Dog } from "@/types/dog";

type RelatedDogsProps = {
  dogs: Dog[];
};

export function RelatedDogs({ dogs }: RelatedDogsProps) {
  const items = dogs.map((dog) => ({
    key: dog.slug,
    content: (
      <DogCard
        dog={dog}
        href={`/caes/${dog.slug}`}
        compact
        linkIcon={<ArrowRight size={16} aria-hidden="true" />}
      />
    ),
  }));

  return (
    <Stack gap="lg">
      <SectionHeading title={dogDetailCopy.relatedTitle} align="center" />
      <Carousel items={items} label={dogDetailCopy.relatedTitle} perView="five" gap="md" />
    </Stack>
  );
}
