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
import {
  adoptionFinalCta,
  adoptionGuidance,
  adoptionHero,
  adoptionIntro,
  adoptionSteps,
  adoptionStepsHeading,
} from "@/features/adoption/data/adoption/adoption";
import { NgoCommitments } from "@/features/ong/components/NgoCommitments";
import { ngoCommitments, ngoContent } from "@/features/ong/data/ngo/ngo";

export function AdoptionPage() {
  return (
    <Stack gap="none">
      <AdoptionHero hero={adoptionHero} intro={adoptionIntro} />
      <Section tone="plain" spacing="large" bottomCurve={{ tone: "sand", shape: "wave" }}>
        <Container>
          <Stack gap="xl">
            <MotionReveal>
              <SectionHeading
                eyebrow={adoptionStepsHeading.eyebrow}
                title={adoptionStepsHeading.title}
                align="center"
              />
            </MotionReveal>
            <AdoptionStepsGrid steps={adoptionSteps} />
          </Stack>
        </Container>
      </Section>
      <Section tone="muted" spacing="large" grain bottomCurve={{ tone: "ink", shape: "wave" }}>
        <Container>
          <Stack gap="xl">
            <MotionReveal>
              <SectionHeading
                eyebrow={ngoContent.eyebrow}
                title={adoptionGuidance.title}
                description={ngoContent.description}
                align="center"
              />
            </MotionReveal>
            <NgoCommitments commitments={ngoCommitments} />
            <MotionReveal>
              <Stack align="center">
                <Link href={adoptionGuidance.cta.href} variant="outline" size="lg">
                  {adoptionGuidance.cta.label}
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
                {adoptionFinalCta.title}
              </Heading>
              <Text size="xl" tone="invertedMuted" align="center">
                {ngoContent.paragraphs[0]}
              </Text>
              <Link href={adoptionFinalCta.cta.href} variant="primary" size="lg">
                {adoptionFinalCta.cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Container>
      </Section>
    </Stack>
  );
}
