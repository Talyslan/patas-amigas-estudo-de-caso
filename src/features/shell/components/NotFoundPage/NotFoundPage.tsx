import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";

const notFoundImage = {
  src: "/images/editorial/cta-home.webp",
  alt: "Cachorro marrom feliz aproveitando um dia ensolarado ao ar livre.",
  width: 1800,
  height: 1000,
};

export function NotFoundPage() {
  return (
    <Section tone="plain" spacing="xl">
      <Container>
        <SplitLayout
          mediaSide="left"
          ratio="wide"
          align="center"
          media={
            <MediaFrame
              image={notFoundImage}
              ratio="landscape"
              hoverZoom
              sizes="(min-width: 768px) 45vw, 100vw"
            />
          }
        >
          <MotionReveal direction="right">
            <Stack gap="lg">
              <Text
                as="span"
                size="sm"
                weight="bold"
                tone="accent"
                transform="uppercase"
                tracking="eyebrow"
              >
                Página não encontrada
              </Text>
              <Heading level={1}>Esta página saiu para passear</Heading>
              <Text size="xl" tone="muted">
                Não encontramos o que você procurava, mas ainda há muitos cães esperando por um lar.
              </Text>
              <Stack direction="responsive" gap="md" align="center" wrap>
                <Link href="/" variant="primary" size="lg">
                  Voltar ao início
                </Link>
                <Link href="/caes" variant="outline" size="lg">
                  Ver cães para adoção
                </Link>
              </Stack>
            </Stack>
          </MotionReveal>
        </SplitLayout>
      </Container>
    </Section>
  );
}
