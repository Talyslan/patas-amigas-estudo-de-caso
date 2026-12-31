import type { ReactNode } from "react";
import { ChatCircleText, ClipboardText, HouseLine } from "@phosphor-icons/react/dist/ssr";
import { AdoptionStepCard } from "@/components/ui/components/AdoptionStepCard/AdoptionStepCard";
import { Grid } from "@/components/ui/primitives/Grid/Grid";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import type { AdoptionIconKey, AdoptionStep } from "@/features/adoption/data/adoption/adoption";

const stepIcons: Record<AdoptionIconKey, ReactNode> = {
  clipboard: <ClipboardText size={24} weight="fill" aria-hidden="true" />,
  chat: <ChatCircleText size={24} weight="fill" aria-hidden="true" />,
  house: <HouseLine size={24} weight="fill" aria-hidden="true" />,
};

type AdoptionStepsGridProps = {
  steps: AdoptionStep[];
  limit?: number;
};

export function AdoptionStepsGrid({ steps, limit }: AdoptionStepsGridProps) {
  const visibleSteps = typeof limit === "number" ? steps.slice(0, limit) : steps;

  return (
    <Grid cols="three" gap="md">
      {visibleSteps.map((step, index) => (
        <MotionReveal key={step.step} fill delay={index * 0.1}>
          <AdoptionStepCard
            step={step.step}
            title={step.title}
            description={step.description}
            icon={stepIcons[step.iconKey]}
          />
        </MotionReveal>
      ))}
    </Grid>
  );
}
