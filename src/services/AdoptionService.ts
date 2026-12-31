import {
  adoptionFinalCta,
  adoptionGuidance,
  adoptionHero,
  adoptionIntro,
  adoptionSteps,
  adoptionStepsHeading,
} from "@/features/adoption/data/adoption/adoption";
import type { AdoptionIntro, AdoptionStep } from "@/features/adoption/data/adoption/adoption";
import type { LocalImage } from "@/types/media";
import { mockApiResponse } from "./mock-api";

export type AdoptionStepsHeading = typeof adoptionStepsHeading;

export type AdoptionGuidance = typeof adoptionGuidance;

export type AdoptionFinalCta = typeof adoptionFinalCta;

export type AdoptionPageData = {
  intro: AdoptionIntro;
  steps: AdoptionStep[];
  hero: LocalImage;
  stepsHeading: AdoptionStepsHeading;
  guidance: AdoptionGuidance;
  finalCta: AdoptionFinalCta;
};

export class AdoptionService {
  async getIntro(): Promise<AdoptionIntro> {
    return mockApiResponse(adoptionIntro);
  }

  async getSteps(): Promise<AdoptionStep[]> {
    return mockApiResponse(adoptionSteps);
  }

  async getHero(): Promise<LocalImage> {
    return mockApiResponse(adoptionHero);
  }

  async getStepsHeading(): Promise<AdoptionStepsHeading> {
    return mockApiResponse(adoptionStepsHeading);
  }

  async getGuidance(): Promise<AdoptionGuidance> {
    return mockApiResponse(adoptionGuidance);
  }

  async getFinalCta(): Promise<AdoptionFinalCta> {
    return mockApiResponse(adoptionFinalCta);
  }

  async getPageData(): Promise<AdoptionPageData> {
    return mockApiResponse({
      intro: adoptionIntro,
      steps: adoptionSteps,
      hero: adoptionHero,
      stepsHeading: adoptionStepsHeading,
      guidance: adoptionGuidance,
      finalCta: adoptionFinalCta,
    });
  }
}

export const adoptionService = new AdoptionService();
