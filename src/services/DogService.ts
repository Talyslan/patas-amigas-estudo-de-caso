import {
  dogDetailCopy,
  dogListingBanner,
  dogListingCopy,
  dogs,
  dogSlugs,
  getDogBySlug,
} from "@/features/dogs/data/dogs/dogs";
import type {
  DogListingBanner as DogListingBannerData,
  DogListingCopy,
} from "@/features/dogs/data/dog-copy";
import type { Dog } from "@/types/dog";
import { mockApiResponse } from "./mock-api";

export type DogDetailCopy = typeof dogDetailCopy;

export type DogListingPageData = {
  dogs: Dog[];
  copy: DogListingCopy;
  banner: DogListingBannerData;
};

export type DogDetailPageData = {
  dog: Dog;
  related: Dog[];
  copy: DogDetailCopy;
};

export class DogService {
  async list(): Promise<Dog[]> {
    return mockApiResponse(dogs);
  }

  async listSlugs(): Promise<readonly string[]> {
    return mockApiResponse(dogSlugs);
  }

  async getBySlug(slug: string): Promise<Dog | undefined> {
    return mockApiResponse(getDogBySlug(slug));
  }

  async getRelated(slug: string): Promise<Dog[]> {
    return mockApiResponse(dogs.filter((dog) => dog.slug !== slug));
  }

  async getListingCopy(): Promise<DogListingCopy> {
    return mockApiResponse(dogListingCopy);
  }

  async getListingBanner(): Promise<DogListingBannerData> {
    return mockApiResponse(dogListingBanner);
  }

  async getListingPageData(): Promise<DogListingPageData> {
    return mockApiResponse({ dogs, copy: dogListingCopy, banner: dogListingBanner });
  }

  async getDetailCopy(): Promise<DogDetailCopy> {
    return mockApiResponse(dogDetailCopy);
  }

  async getDetailPageData(slug: string): Promise<DogDetailPageData | undefined> {
    const dog = getDogBySlug(slug);
    if (!dog) {
      return undefined;
    }
    const related = dogs.filter((candidate) => candidate.slug !== dog.slug);
    return mockApiResponse({ dog, related, copy: dogDetailCopy });
  }
}

export const dogService = new DogService();
