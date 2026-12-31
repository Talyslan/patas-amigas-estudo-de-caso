import {
  homeCta,
  homeGallery,
  homeHero,
  homeStatement,
  homeTeasers,
} from "@/features/home/data/home/home";
import type { HomeCta, HomeGallerySection, HomeHero } from "@/features/home/data/home/home";
import { mockApiResponse } from "./mock-api";

export type HomeTeasers = typeof homeTeasers;

export type HomePageData = {
  hero: HomeHero;
  gallery: HomeGallerySection;
  cta: HomeCta;
  statement: string;
  teasers: HomeTeasers;
};

export class HomeService {
  async getHero(): Promise<HomeHero> {
    return mockApiResponse(homeHero);
  }

  async getGallery(): Promise<HomeGallerySection> {
    return mockApiResponse(homeGallery);
  }

  async getCta(): Promise<HomeCta> {
    return mockApiResponse(homeCta);
  }

  async getStatement(): Promise<string> {
    return mockApiResponse(homeStatement);
  }

  async getTeasers(): Promise<HomeTeasers> {
    return mockApiResponse(homeTeasers);
  }

  async getPageData(): Promise<HomePageData> {
    return mockApiResponse({
      hero: homeHero,
      gallery: homeGallery,
      cta: homeCta,
      statement: homeStatement,
      teasers: homeTeasers,
    });
  }
}

export const homeService = new HomeService();
