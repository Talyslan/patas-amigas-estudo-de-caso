import { dogs, dogSlugs, getDogBySlug } from "@/features/dogs/data/dogs/dogs";
import { filterDogs } from "@/features/dogs/lib/filter-dogs/filter-dogs";
import type { DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import type { Dog } from "@/types/dog";
import { mockApiResponse } from "./mock-api";

export type DogListFilter = Pick<DogListParams, "q" | "porte" | "energia" | "sexo">;

export class DogService {
  async list(filter?: DogListFilter): Promise<Dog[]> {
    const result = filter ? filterDogs(dogs, filter) : dogs;
    return mockApiResponse(result);
  }

  async listSlugs(): Promise<readonly string[]> {
    return mockApiResponse(dogSlugs);
  }

  async getBySlug(slug: string): Promise<Dog | undefined> {
    return mockApiResponse(getDogBySlug(slug));
  }
}

export const dogService = new DogService();
