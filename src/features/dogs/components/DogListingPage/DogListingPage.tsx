import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import type { DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import type { DogListingPageData } from "@/services/DogService";

type DogListingPageProps = {
  params: DogListParams;
  data: DogListingPageData;
};

export function DogListingPage({ params, data }: DogListingPageProps) {
  return (
    <>
      <DogListingBanner banner={data.banner} />
      <DogListingContent params={params} dogs={data.dogs} copy={data.copy} />
    </>
  );
}
