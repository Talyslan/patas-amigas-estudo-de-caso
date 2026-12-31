import {
  ngoCommitments,
  ngoCommunityCta,
  ngoContent,
  ngoHero,
  ngoImages,
  ngoStats,
  ngoStatsHeading,
  ngoStoryHeading,
} from "@/features/ong/data/ngo/ngo";
import type { NgoCommitment, NgoContent, NgoStat } from "@/features/ong/data/ngo/ngo";
import type { LocalImage } from "@/types/media";
import { mockApiResponse } from "./mock-api";

export type NgoImages = typeof ngoImages;

export type NgoStatsHeading = typeof ngoStatsHeading;

export type NgoCommunityCta = typeof ngoCommunityCta;

export type NgoPageData = {
  content: NgoContent;
  stats: NgoStat[];
  commitments: NgoCommitment[];
  images: NgoImages;
  hero: LocalImage;
  storyHeading: string;
  statsHeading: NgoStatsHeading;
  communityCta: NgoCommunityCta;
};

export class NgoService {
  async getContent(): Promise<NgoContent> {
    return mockApiResponse(ngoContent);
  }

  async getStats(): Promise<NgoStat[]> {
    return mockApiResponse(ngoStats);
  }

  async getCommitments(): Promise<NgoCommitment[]> {
    return mockApiResponse(ngoCommitments);
  }

  async getImages(): Promise<NgoImages> {
    return mockApiResponse(ngoImages);
  }

  async getHero(): Promise<LocalImage> {
    return mockApiResponse(ngoHero);
  }

  async getStoryHeading(): Promise<string> {
    return mockApiResponse(ngoStoryHeading);
  }

  async getStatsHeading(): Promise<NgoStatsHeading> {
    return mockApiResponse(ngoStatsHeading);
  }

  async getCommunityCta(): Promise<NgoCommunityCta> {
    return mockApiResponse(ngoCommunityCta);
  }

  async getPageData(): Promise<NgoPageData> {
    return mockApiResponse({
      content: ngoContent,
      stats: ngoStats,
      commitments: ngoCommitments,
      images: ngoImages,
      hero: ngoHero,
      storyHeading: ngoStoryHeading,
      statsHeading: ngoStatsHeading,
      communityCta: ngoCommunityCta,
    });
  }
}

export const ngoService = new NgoService();
