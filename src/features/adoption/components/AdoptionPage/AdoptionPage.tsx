import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { AdoptionHero } from "@/features/adoption/components/AdoptionHero";
import { AdoptionStepsGrid } from "@/features/adoption/components/AdoptionStepsGrid";
import { NgoCommitments } from "@/features/ong/components/NgoCommitments";
import { adoptionService, ngoService } from "@/services";

export async function AdoptionPage() {
  const [adoption, ngo] = await Promise.all([
    adoptionService.getPageData(),
    ngoService.getPageData(),
  ]);

  return (
    <Stack gap="none">
      <AdoptionHero hero={adoption.hero} intro={adoption.intro} />
      <Section tone="plain" spacing="large" bottomCurve={{ tone: "sand", shape: "wave" }}>
        <Container>
          <Stack gap="xl">
            <MotionReveal>
              <SectionHeading
                eyebrow={adoption.stepsHeading.eyebrow}
                title={adoption.stepsHeading.title}
                align="center"
              />
            </MotionReveal>
            <AdoptionStepsGrid steps={adoption.steps} />
          </Stack>
        </Container>
      </Section>
      <Section tone="muted" spacing="large" grain bottomCurve={{ tone: "ink", shape: "wave" }}>
        <Container>
          <Stack gap="xl">
            <MotionReveal>
              <SectionHeading
                eyebrow={ngo.content.eyebrow}
                title={adoption.guidance.title}
                description={ngo.content.description}
                align="center"
              />
            </MotionReveal>
            <NgoCommitments commitments={ngo.commitments} />
            <MotionReveal>
              <Stack align="center">
                <Link href={adoption.guidance.cta.href} variant="outline" size="lg">
                  {adoption.guidance.cta.label}
                </Link>
              </Stack>
            </MotionReveal>
          </Stack>
        </Container>
      </Section>
      <Section tone="dark" spacing="large">
        <Container>
          <MotionReveal>
            <Stack gap="lg" align="center">
              <Heading level={2} tone="inverted" align="center">
                {adoption.finalCta.title}
              </Heading>
              <Text size="xl" tone="invertedMuted" align="center">
                {ngo.content.paragraphs[0]}
              </Text>
              <Link href={adoption.finalCta.cta.href} variant="primary" size="lg">
                {adoption.finalCta.cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Container>
      </Section>
    </Stack>
  );
}
