import type { Metadata } from "next";
import { Suspense } from "react";
import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import { DogListingRoute } from "@/features/dogs/components/DogListingRoute/DogListingRoute";
import { dogListingBanner, dogListingCopy } from "@/features/dogs/data/dogs/dogs";
import { dogService } from "@/services";

export const metadata: Metadata = {
  title: "Cães para adoção — Patas Amigas",
  description: dogListingCopy.description,
};

export default async function DogsPage() {
  const dogs = await dogService.list();

  return (
    <>
      <DogListingBanner banner={dogListingBanner} />
      <Suspense fallback={<DogListingContent params={{}} dogs={dogs} copy={dogListingCopy} />}>
        <DogListingRoute dogs={dogs} copy={dogListingCopy} />
      </Suspense>
    </>
  );
}
