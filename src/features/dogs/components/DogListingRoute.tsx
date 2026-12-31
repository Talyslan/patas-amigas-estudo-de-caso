"use client";

import { redirect, useSearchParams } from "next/navigation";
import { DogListingContent } from "@/features/dogs/components/DogListingContent";
import { dogs } from "@/features/dogs/data/dogs";
import { filterDogs } from "@/features/dogs/lib/filter-dogs";
import {
  canonicalizeDogListParams,
  parseDogListParams,
  type RawSearchParams,
} from "@/features/dogs/lib/dog-params";
import { totalPagesFor } from "@/features/dogs/lib/paginate";

type SearchParamsReader = Pick<URLSearchParams, "keys" | "getAll">;

const toRawSearchParams = (searchParams: SearchParamsReader): RawSearchParams => {
  const raw: RawSearchParams = {};
  for (const key of new Set(searchParams.keys())) {
    const values = searchParams.getAll(key);
    raw[key] = values.length > 1 ? values : values[0];
  }
  return raw;
};

export function DogListingRoute() {
  const searchParams = useSearchParams();
  const raw = toRawSearchParams(searchParams);
  const parsed = parseDogListParams(raw);
  const unfavorited = filterDogs(dogs, { ...parsed, favoritos: undefined });
  const pageCount = totalPagesFor(unfavorited.length);
  const { params, redirectTo } = canonicalizeDogListParams(raw, { pageCount });

  if (redirectTo) {
    redirect(redirectTo);
  }

  return <DogListingContent params={params} />;
}
