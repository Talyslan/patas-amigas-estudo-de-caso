import type { ReactNode } from "react";
import { ChatCircleText, ClipboardText, HouseLine } from "@phosphor-icons/react/dist/ssr";
import { AdoptionStepCard } from "@/components/ui/components/AdoptionStepCard";
import { Grid } from "@/components/ui/primitives/Grid";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { adoptionSteps, type AdoptionIconKey } from "@/features/adoption/data/adoption";

const stepIcons: Record<AdoptionIconKey, ReactNode> = {
  clipboard: <ClipboardText size={24} weight="fill" aria-hidden="true" />,
  chat: <ChatCircleText size={24} weight="fill" aria-hidden="true" />,
  house: <HouseLine size={24} weight="fill" aria-hidden="true" />,
};

type AdoptionStepsGridProps = {
  limit?: number;
};

export function AdoptionStepsGrid({ limit }: AdoptionStepsGridProps) {
  const steps = typeof limit === "number" ? adoptionSteps.slice(0, limit) : adoptionSteps;

  return (
    <Grid cols="three" gap="md">
      {steps.map((step, index) => (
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
