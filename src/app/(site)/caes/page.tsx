import type { Metadata } from "next";
import { Suspense } from "react";
import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import { DogListingRoute } from "@/features/dogs/components/DogListingRoute";
import { dogListingCopy } from "@/features/dogs/data/dogs";
import { siteName } from "@/features/shell/data/site";

export const metadata: Metadata = {
  title: `Cães para adoção — ${siteName}`,
  description: dogListingCopy.description,
};

export default function DogsPage() {
  return (
    <>
      <DogListingBanner />
      <Suspense fallback={<DogListingContent params={{}} />}>
        <DogListingRoute />
      </Suspense>
    </>
  );
}
