import { ArrowLeft, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { DogPhotoCarousel } from "@/components/ui/components/DogPhotoCarousel/DogPhotoCarousel";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Badge } from "@/components/ui/primitives/Badge/Badge";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Divider } from "@/components/ui/primitives/Divider";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { DogFacts } from "@/features/dogs/components/DogFacts/DogFacts";
import { RelatedDogs } from "@/features/dogs/components/RelatedDogs/RelatedDogs";
import { adoptionWhatsAppHref } from "@/lib/whatsapp/whatsapp";
import type { NavLink } from "@/types/navigation";

type DogDetailCopy = {
  backLink: NavLink;
  adoptCtaLabel: string;
  secondaryCta: NavLink;
  relatedTitle: string;
};
import type { Dog } from "@/types/dog";

type DogDetailPageProps = {
  dog: Dog;
  related: Dog[];
  copy: DogDetailCopy;
};

export function DogDetailPage({ dog, related, copy }: DogDetailPageProps) {
  return (
    <Section tone="plain" spacing="compact">
      <Container>
        <Stack gap="xl">
          <Stack direction="row" justify="start">
            <Link href={copy.backLink.href} variant="subtle">
              <ArrowLeft size={16} aria-hidden="true" />
              {copy.backLink.label}
            </Link>
          </Stack>
          <SplitLayout
            mediaSide="left"
            ratio="wide"
            align="start"
            media={
              <DogPhotoCarousel
                photos={dog.photos}
                label={`Fotos de ${dog.name}`}
                sizes="(min-width: 768px) 45vw, 100vw"
                ratio="fiveFour"
                overlay="soft"
                controls
                counter
                eager
              />
            }
          >
            <MotionReveal immediate direction="right">
              <Stack gap="lg">
                <Stack gap="sm">
                  <Text
                    as="span"
                    size="sm"
                    weight="bold"
                    tone="accent"
                    transform="uppercase"
                    tracking="eyebrow"
                  >
                    {dog.breed}
                  </Text>
                  <Heading level={1}>{dog.name}</Heading>
                  <Text size="xl" tone="muted">
                    {dog.description}
                  </Text>
                </Stack>
                <DogFacts dog={dog} />
                <Stack direction="row" gap="xs" wrap>
                  {dog.traits.map((trait) => (
                    <Badge key={trait} tone="neutral">
                      {trait}
                    </Badge>
                  ))}
                </Stack>
                <Divider />
                <Stack direction="responsive" gap="md" align="center" wrap>
                  <Anchor
                    href={adoptionWhatsAppHref(dog.name)}
                    variant="primary"
                    size="lg"
                    external
                  >
                    <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                    {copy.adoptCtaLabel}
                  </Anchor>
                  <Link href={copy.secondaryCta.href} variant="outline" size="lg">
                    {copy.secondaryCta.label}
                  </Link>
                </Stack>
              </Stack>
            </MotionReveal>
          </SplitLayout>
          <Divider />
          <RelatedDogs dogs={related} title={copy.relatedTitle} />
        </Stack>
      </Container>
    </Section>
  );
}
