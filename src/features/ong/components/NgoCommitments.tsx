import { Grid } from "@/components/ui/primitives/Grid/Grid";
import { Heading } from "@/components/ui/primitives/Heading";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Paper } from "@/components/ui/primitives/Paper/Paper";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { NgoIcon } from "@/features/ong/components/NgoIcon";
import type { NgoCommitment } from "@/features/ong/data/ngo/ngo";

type NgoCommitmentsProps = {
  commitments: NgoCommitment[];
  tone?: "light" | "dark";
};

export function NgoCommitments({ commitments, tone = "light" }: NgoCommitmentsProps) {
  const isDark = tone === "dark";

  return (
    <Grid cols="two" gap="md">
      {commitments.map((item, index) => (
        <MotionReveal key={item.id} fill delay={index * 0.08}>
          <Paper tone={isDark ? "dark" : "default"} padding="lg" height="full">
            <Stack gap="md">
              <Text as="span" size="xl" tone={isDark ? "clayLight" : "accent"} ariaHidden>
                <NgoIcon iconKey={item.iconKey} />
              </Text>
              <Heading level={3} tone={isDark ? "inverted" : "default"}>
                {item.title}
              </Heading>
              <Text size="md" tone={isDark ? "invertedMuted" : "muted"}>
                {item.description}
              </Text>
            </Stack>
          </Paper>
        </MotionReveal>
      ))}
    </Grid>
  );
}
