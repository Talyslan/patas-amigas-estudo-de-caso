import { Container } from "@/components/ui/primitives/Container";
import { Section } from "@/components/ui/primitives/Section";
import { StatsGrid } from "@/features/ong/components/StatsGrid";

export function StatsBand() {
  return (
    <Section tone="plain" spacing="compact">
      <Container>
        <StatsGrid delayStep={0.06} />
      </Container>
    </Section>
  );
}
