import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import type { DogListingBanner as DogListingBannerData, DogListingCopy } from "@/features/dogs/data/dog-copy";
import type { DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import type { Dog } from "@/types/dog";

type DogListingPageProps = {
  params: DogListParams;
  dogs: Dog[];
  copy: DogListingCopy;
  banner: DogListingBannerData;
};

export function DogListingPage({ params, dogs, copy, banner }: DogListingPageProps) {
  return (
    <>
      <DogListingBanner banner={banner} />
      <DogListingContent params={params} dogs={dogs} copy={copy} />
    </>
  );
}
