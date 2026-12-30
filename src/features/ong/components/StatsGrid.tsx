import { StatCard } from "@/components/ui/components/StatCard";
import { Grid } from "@/components/ui/primitives/Grid";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { NgoIcon } from "@/features/ong/components/NgoIcon";
import { ngoStats } from "@/features/ong/data/ngo";

type StatsGridProps = {
  delayStep?: number;
};

export function StatsGrid({ delayStep = 0.08 }: StatsGridProps) {
  return (
    <Grid cols="four" gap="md">
      {ngoStats.map((stat, index) => (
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
