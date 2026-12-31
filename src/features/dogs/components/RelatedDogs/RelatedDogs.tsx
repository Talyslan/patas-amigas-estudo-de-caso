import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { DogCard } from "@/components/ui/components/DogCard/DogCard";
import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Carousel } from "@/components/ui/primitives/Carousel/Carousel";
import { Stack } from "@/components/ui/primitives/Stack";
import type { Dog } from "@/types/dog";

type RelatedDogsProps = {
  dogs: Dog[];
  title: string;
};

export function RelatedDogs({ dogs, title }: RelatedDogsProps) {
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
      <SectionHeading title={title} align="center" />
      <Carousel items={items} label={title} perView="five" gap="md" />
    </Stack>
  );
}
