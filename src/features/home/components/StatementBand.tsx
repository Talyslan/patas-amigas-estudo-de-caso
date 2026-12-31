import { Heading } from "@/components/ui/primitives/Heading";
import { Container } from "@/components/ui/primitives/Container/Container";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { Stack } from "@/components/ui/primitives/Stack";

type StatementBandProps = {
  statement: string;
};

export function StatementBand({ statement }: StatementBandProps) {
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
              {statement}
            </Heading>
          </Stack>
        </MotionReveal>
      </Container>
    </Section>
  );
}
