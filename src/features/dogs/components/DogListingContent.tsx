import { Container } from "@/components/ui/primitives/Container/Container";
import { Heading } from "@/components/ui/primitives/Heading";
import { MotionReveal } from "@/components/ui/primitives/MotionReveal/MotionReveal";
import { Section } from "@/components/ui/primitives/Section/Section";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";
import { Stack } from "@/components/ui/primitives/Stack";
import { DogFilters } from "@/features/dogs/components/DogFilters/DogFilters";
import { DogResults } from "@/features/dogs/components/DogResults/DogResults";
import { DogSearchForm } from "@/features/dogs/components/DogSearchForm/DogSearchForm";
import type { DogListingCopy } from "@/features/dogs/data/dog-copy";
import type { DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import { DOG_RESULTS_ID } from "@/features/dogs/lib/results-anchor/results-anchor";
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
