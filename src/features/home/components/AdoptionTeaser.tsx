import { SectionHeading } from "@/components/ui/components/SectionHeading";
import { Container } from "@/components/ui/primitives/Container/Container";
import { Link } from "@/components/ui/primitives/Link/Link";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { AdoptionStepsGrid } from "@/features/adoption/components/AdoptionStepsGrid";
import type { AdoptionIntro, AdoptionStep } from "@/features/adoption/data/adoption/adoption";
import type { NavLink } from "@/types/navigation";

type AdoptionTeaserProps = {
  intro: AdoptionIntro;
  steps: AdoptionStep[];
  cta: NavLink;
};

export function AdoptionTeaser({ intro, steps, cta }: AdoptionTeaserProps) {
  return (
    <Section id="adocao" tone="plain" bottomCurve={{ tone: "sand", shape: "wave" }}>
      <Container>
        <Stack gap="lg">
          <MotionReveal direction="scale">
            <SectionHeading
              eyebrow={intro.eyebrow}
              title={intro.title}
              description={intro.description}
              align="center"
            />
          </MotionReveal>
          <AdoptionStepsGrid steps={steps} limit={3} />
          <MotionReveal>
            <Stack align="center">
              <Link href={cta.href} variant="primary" size="lg">
                {cta.label}
              </Link>
            </Stack>
          </MotionReveal>
        </Stack>
      </Container>
    </Section>
  );
}
