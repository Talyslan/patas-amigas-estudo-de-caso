import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import type { DogListParams } from "@/features/dogs/lib/dog-params";

type DogListingPageProps = {
  params: DogListParams;
};

export function DogListingPage({ params }: DogListingPageProps) {
  return (
    <>
      <DogListingBanner />
      <DogListingContent params={params} />
    </>
  );
}
