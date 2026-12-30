import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Carousel } from "@/components/ui/primitives/Carousel";
import { Container } from "@/components/ui/primitives/Container";
import { Link } from "@/components/ui/primitives/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { DogGridItem } from "@/features/dogs/components/DogGridItem";
import { dogs } from "@/features/dogs/data/dogs";
import { homeGallery } from "@/features/home/data/home";

const galleryItems = dogs.map((dog, index) => ({
  key: dog.id,
  content: <DogGridItem dog={dog} delay={index * 0.05} layout="featured" />,
}));

export function FeaturedDogs() {
  return (
    <Section id={homeGallery.id} tone="plain" bottomCurve={{ tone: "ink", shape: "wave" }}>
      <Container>
        <Stack gap="lg">
          <MotionReveal direction="scale">
            <SectionHeading
              eyebrow={homeGallery.eyebrow}
              title={homeGallery.title}
              description={homeGallery.description}
              align="center"
            />
          </MotionReveal>
          <Carousel items={galleryItems} label={homeGallery.title} perView="three" gap="md" />
          <MotionReveal>
            <Stack align="center">
              <Link href={homeGallery.cta.href} variant="outline" size="lg">
                {homeGallery.cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Stack>
      </Container>
    </Section>
  );
}
