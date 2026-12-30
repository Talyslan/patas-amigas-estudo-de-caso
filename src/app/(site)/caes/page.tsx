import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DogListingPage } from "@/features/dogs/components/DogListingPage";
import { dogListingCopy, dogs } from "@/features/dogs/data/dogs";
import { filterDogs } from "@/features/dogs/lib/filter-dogs";
import {
  canonicalizeDogListParams,
  parseDogListParams,
  type RawSearchParams,
} from "@/features/dogs/lib/dog-params";
import { totalPagesFor } from "@/features/dogs/lib/paginate";
import { siteName } from "@/features/shell/data/site";

export const metadata: Metadata = {
  title: `Cães para adoção — ${siteName}`,
  description: dogListingCopy.description,
};

type DogsPageProps = {
  searchParams: Promise<RawSearchParams>;
};

export default async function DogsPage({ searchParams }: DogsPageProps) {
  const raw = await searchParams;
  const parsed = parseDogListParams(raw);
  const unfavorited = filterDogs(dogs, { ...parsed, favoritos: undefined });
  const pageCount = totalPagesFor(unfavorited.length);
  const { params, redirectTo } = canonicalizeDogListParams(raw, { pageCount });

  if (redirectTo) {
    redirect(redirectTo);
  }

  return <DogListingPage params={params} />;
}
