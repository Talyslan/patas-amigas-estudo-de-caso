import { Heading } from "@/components/ui/primitives/Heading";
import { Container } from "@/components/ui/primitives/Container";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { Stack } from "@/components/ui/primitives/Stack";
import { homeStatement } from "@/features/home/data/home";

export function StatementBand() {
  return (
    <Section
      tone="muted"
      grain
      bottomCurve={{ tone: "sand", shape: "wave", flip: true, offset: "drop" }}
    >
      <Container>
        <MotionReveal direction="scale">
          <Stack align="center">
            <Heading level={2} size="display" align="center">
              {homeStatement}
            </Heading>
          </Stack>
        </MotionReveal>
      </Container>
    </Section>
  );
}
