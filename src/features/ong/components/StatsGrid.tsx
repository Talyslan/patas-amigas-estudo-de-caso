import { StatCard } from "@/components/ui/components/StatCard/StatCard";
import { Grid } from "@/components/ui/primitives/Grid/Grid";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { NgoIcon } from "@/features/ong/components/NgoIcon";
import type { NgoStat } from "@/features/ong/data/ngo/ngo";

type StatsGridProps = {
  stats: NgoStat[];
  delayStep?: number;
};

export function StatsGrid({ stats, delayStep = 0.08 }: StatsGridProps) {
  return (
    <Grid cols="four" gap="md">
      {stats.map((stat, index) => (
        <MotionReveal key={stat.id} fill delay={index * delayStep}>
          <StatCard
            value={stat.value}
            label={stat.label}
            icon={<NgoIcon iconKey={stat.iconKey} />}
          />
        </MotionReveal>
      ))}
    </Grid>
  );
}
