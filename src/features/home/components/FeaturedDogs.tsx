import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Carousel } from "@/components/ui/primitives/Carousel/Carousel";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { DogGridItem } from "@/features/dogs/components/DogGridItem/DogGridItem";
import type { HomeGallerySection } from "@/features/home/data/home/home";
import type { Dog } from "@/types/dog";

type FeaturedDogsProps = {
  dogs: Dog[];
  gallery: HomeGallerySection;
};

export function FeaturedDogs({ dogs, gallery }: FeaturedDogsProps) {
  const galleryItems = dogs.map((dog, index) => ({
    key: dog.id,
    content: <DogGridItem dog={dog} delay={index * 0.05} layout="featured" />,
  }));

  return (
    <Section id={gallery.id} tone="plain" bottomCurve={{ tone: "ink", shape: "wave" }}>
      <Container>
        <Stack gap="lg">
          <MotionReveal direction="scale">
            <SectionHeading
              eyebrow={gallery.eyebrow}
              title={gallery.title}
              description={gallery.description}
              align="center"
            />
          </MotionReveal>
          <Carousel items={galleryItems} label={gallery.title} perView="three" gap="md" />
          <MotionReveal>
            <Stack align="center">
              <Link href={gallery.cta.href} variant="outline" size="lg">
                {gallery.cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Stack>
      </Container>
    </Section>
  );
}
