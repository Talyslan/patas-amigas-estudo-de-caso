import type { Metadata } from "next";
import { Suspense } from "react";
import { DogListingBanner } from "@/features/dogs/components/DogListingBanner";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import { DogListingRoute } from "@/features/dogs/components/DogListingRoute/DogListingRoute";
import { dogService, siteService } from "@/services";

export async function generateMetadata(): Promise<Metadata> {
  const [listing, site] = await Promise.all([
    dogService.getListingPageData(),
    siteService.getSite(),
  ]);

  return {
    title: `Cães para adoção — ${site.name}`,
    description: listing.copy.description,
  };
}

export default async function DogsPage() {
  const listing = await dogService.getListingPageData();

  return (
    <>
      <DogListingBanner banner={listing.banner} />
      <Suspense
        fallback={<DogListingContent params={{}} dogs={listing.dogs} copy={listing.copy} />}
      >
        <DogListingRoute dogs={listing.dogs} copy={listing.copy} />
      </Suspense>
    </>
  );
}
