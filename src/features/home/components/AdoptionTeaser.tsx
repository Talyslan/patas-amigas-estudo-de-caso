import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container";
import { Link } from "@/components/ui/primitives/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { AdoptionStepsGrid } from "@/features/adoption/components/AdoptionStepsGrid";
import { adoptionIntro } from "@/features/adoption/data/adoption";
import { homeTeasers } from "@/features/home/data/home";

export function AdoptionTeaser() {
  return (
    <Section id="adocao" tone="plain" bottomCurve={{ tone: "sand", shape: "wave" }}>
      <Container>
        <Stack gap="lg">
          <MotionReveal direction="scale">
            <SectionHeading
              eyebrow={adoptionIntro.eyebrow}
              title={adoptionIntro.title}
              description={adoptionIntro.description}
              align="center"
            />
          </MotionReveal>
          <AdoptionStepsGrid limit={3} />
          <MotionReveal>
            <Stack align="center">
              <Link href={homeTeasers.adoption.href} variant="primary" size="lg">
                {homeTeasers.adoption.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Stack>
      </Container>
    </Section>
  );
}
