import { Container } from "@/components/ui/primitives/Container";
import { Section } from "@/components/ui/primitives/Section";
import { StatsGrid } from "@/features/ong/components/StatsGrid";
import type { NgoStat } from "@/features/ong/data/ngo";

type StatsBandProps = {
  stats: NgoStat[];
};

export function StatsBand({ stats }: StatsBandProps) {
  return (
    <Section tone="plain" spacing="compact">
      <Container>
        <StatsGrid stats={stats} delayStep={0.06} />
      </Container>
    </Section>
  );
}
