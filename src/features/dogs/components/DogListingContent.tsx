import { Container } from "@/components/ui/primitives/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal";
import { Section } from "@/components/ui/primitives/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { DogFilters } from "@/features/dogs/components/DogFilters";
import { DogResults } from "@/features/dogs/components/DogResults";
import { DogSearchForm } from "@/features/dogs/components/DogSearchForm";
import type { DogListingCopy } from "@/features/dogs/data/dog-copy";
import type { DogListParams } from "@/features/dogs/lib/dog-params";
import { DOG_RESULTS_ID } from "@/features/dogs/lib/results-anchor";
import type { Dog } from "@/types/dog";

type DogListingContentProps = {
  params: DogListParams;
  dogs: Dog[];
  copy: DogListingCopy;
};

export function DogListingContent({ params, dogs, copy }: DogListingContentProps) {
  return (
    <Section id={DOG_RESULTS_ID} tone="plain" spacing="tight">
      <Container>
        <SplitLayout
          mediaSide="left"
          ratio="sidebar"
          mediaSticky
          media={
            <Stack gap="lg">
              <DogSearchForm params={params} />
              <DogFilters params={params} />
            </Stack>
          }
        >
          <Stack gap="lg">
            <MotionReveal immediate>
              <Heading level={2} srOnly>
                {copy.resultsHeading}
              </Heading>
            </MotionReveal>
            <DogResults dogs={dogs} params={params} />
          </Stack>
        </SplitLayout>
      </Container>
    </Section>
  );
}
