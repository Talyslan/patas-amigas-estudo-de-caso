import { describe, expect, it } from "vitest";
import { siteContact } from "@/config/contact/contact";
import {
  adoptionFinalCta,
  adoptionGuidance,
  adoptionHero,
  adoptionIntro,
  adoptionSteps,
  adoptionStepsHeading,
} from "@/features/adoption/data/adoption/adoption";
import {
  dogDetailCopy,
  dogListingBanner,
  dogListingCopy,
  dogs,
  dogSlugs,
} from "@/features/dogs/data/dogs/dogs";
import {
  homeCta,
  homeGallery,
  homeHero,
  homeStatement,
  homeTeasers,
} from "@/features/home/data/home/home";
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
import {
  footerCommitment,
  footerCredit,
  footerSectionHeadings,
  footerSocials,
  footerStatement,
  footerStudyNotice,
} from "@/features/shell/data/footer/footer";
import { footerNavGroup, headerCta, primaryNav } from "@/features/shell/data/navigation/navigation";
import {
  dogNotFoundTitle,
  notFoundCopy,
  notFoundImage,
  siteBrand,
  siteClosing,
  siteCopyright,
  siteDescription,
  siteMetadata,
  siteName,
  siteTagline,
  siteTitle,
} from "@/features/shell/data/site/site";
import {
  adoptionService,
  dogService,
  homeService,
  mockApiResponse,
  ngoService,
  siteService,
} from "@/services";

describe("mockApiResponse", () => {
  it("resolves a cloned copy of the mock data", async () => {
    const source = { name: "Patas Amigas" };
    const response = await mockApiResponse(source);

    expect(response).toEqual(source);
    expect(response).not.toBe(source);
  });
});

describe("SiteService", () => {
  it("returns site metadata, brand and not-found data", async () => {
    const [site, metadata, notFound] = await Promise.all([
      siteService.getSite(),
      siteService.getMetadata(),
      siteService.getNotFound(),
    ]);

    expect(site).toMatchObject({
      name: siteName,
      brand: siteBrand,
      title: siteTitle,
      description: siteDescription,
      metadata: siteMetadata,
      tagline: siteTagline,
      closing: siteClosing,
      copyright: siteCopyright,
      notFoundCopy,
      notFoundImage,
      dogNotFoundTitle,
    });
    expect(metadata).toEqual(siteMetadata);
    expect(notFound).toEqual({
      copy: notFoundCopy,
      image: notFoundImage,
      siteTitle,
      dogNotFoundTitle,
    });
  });

  it("returns navigation, footer, contact and the aggregated chrome payload", async () => {
    const [navigation, footer, contact, chrome] = await Promise.all([
      siteService.getNavigation(),
      siteService.getFooter(),
      siteService.getContact(),
      siteService.getChrome(),
    ]);

    expect(navigation).toEqual({ primaryNav, headerCta, footerNavGroup });
    expect(footer).toEqual({
      socials: footerSocials,
      commitment: footerCommitment,
      statement: footerStatement,
      sectionHeadings: footerSectionHeadings,
      credit: footerCredit,
      studyNotice: footerStudyNotice,
    });
    expect(contact).toEqual(siteContact);
    expect(chrome.site.brand).toEqual(siteBrand);
    expect(chrome.navigation.primaryNav).toEqual(primaryNav);
    expect(chrome.footer.statement).toEqual(footerStatement);
    expect(chrome.contact).toEqual(siteContact);
    expect(chrome.site).not.toBe(siteBrand);
  });
});

describe("DogService", () => {
  it("returns the dog catalog, slugs and individual dogs", async () => {
    const [list, slugs, bolinha, missing] = await Promise.all([
      dogService.list(),
      dogService.listSlugs(),
      dogService.getBySlug("bolinha"),
      dogService.getBySlug("inexistente"),
    ]);

    expect(list).toEqual(dogs);
    expect(slugs).toEqual(dogSlugs);
    expect(bolinha).toEqual(dogs[0]);
    expect(bolinha).not.toBe(dogs[0]);
    expect(missing).toBeUndefined();
  });

  it("returns related dogs and detail page data", async () => {
    const [related, detail, missingDetail, detailCopy] = await Promise.all([
      dogService.getRelated("bolinha"),
      dogService.getDetailPageData("luna"),
      dogService.getDetailPageData("inexistente"),
      dogService.getDetailCopy(),
    ]);

    expect(related).toHaveLength(11);
    expect(related.some((dog) => dog.slug === "bolinha")).toBe(false);
    expect(detail).toEqual({
      dog: dogs[1],
      related: dogs.filter((dog) => dog.slug !== "luna"),
      copy: dogDetailCopy,
    });
    expect(missingDetail).toBeUndefined();
    expect(detailCopy).toEqual(dogDetailCopy);
  });

  it("returns listing copy, banner and aggregate listing data", async () => {
    const [copy, banner, listing] = await Promise.all([
      dogService.getListingCopy(),
      dogService.getListingBanner(),
      dogService.getListingPageData(),
    ]);

    expect(copy).toEqual(dogListingCopy);
    expect(banner).toEqual(dogListingBanner);
    expect(listing).toEqual({ dogs, copy: dogListingCopy, banner: dogListingBanner });
  });
});

describe("NgoService", () => {
  it("returns each NGO content block and the aggregate page payload", async () => {
    const [content, stats, commitments, images, hero, story, statsHeading, community, page] =
      await Promise.all([
        ngoService.getContent(),
        ngoService.getStats(),
        ngoService.getCommitments(),
        ngoService.getImages(),
        ngoService.getHero(),
        ngoService.getStoryHeading(),
        ngoService.getStatsHeading(),
        ngoService.getCommunityCta(),
        ngoService.getPageData(),
      ]);

    expect(content).toEqual(ngoContent);
    expect(stats).toEqual(ngoStats);
    expect(commitments).toEqual(ngoCommitments);
    expect(images).toEqual(ngoImages);
    expect(hero).toEqual(ngoHero);
    expect(story).toBe(ngoStoryHeading);
    expect(statsHeading).toEqual(ngoStatsHeading);
    expect(community).toEqual(ngoCommunityCta);
    expect(page).toEqual({
      content: ngoContent,
      stats: ngoStats,
      commitments: ngoCommitments,
      images: ngoImages,
      hero: ngoHero,
      storyHeading: ngoStoryHeading,
      statsHeading: ngoStatsHeading,
      communityCta: ngoCommunityCta,
    });
  });
});

describe("AdoptionService", () => {
  it("returns each adoption content block and the aggregate page payload", async () => {
    const [intro, steps, hero, stepsHeading, guidance, finalCta, page] = await Promise.all([
      adoptionService.getIntro(),
      adoptionService.getSteps(),
      adoptionService.getHero(),
      adoptionService.getStepsHeading(),
      adoptionService.getGuidance(),
      adoptionService.getFinalCta(),
      adoptionService.getPageData(),
    ]);

    expect(intro).toEqual(adoptionIntro);
    expect(steps).toEqual(adoptionSteps);
    expect(hero).toEqual(adoptionHero);
    expect(stepsHeading).toEqual(adoptionStepsHeading);
    expect(guidance).toEqual(adoptionGuidance);
    expect(finalCta).toEqual(adoptionFinalCta);
    expect(page).toEqual({
      intro: adoptionIntro,
      steps: adoptionSteps,
      hero: adoptionHero,
      stepsHeading: adoptionStepsHeading,
      guidance: adoptionGuidance,
      finalCta: adoptionFinalCta,
    });
  });
});

describe("HomeService", () => {
  it("returns each home section and the aggregate page payload", async () => {
    const [hero, gallery, cta, statement, teasers, page] = await Promise.all([
      homeService.getHero(),
      homeService.getGallery(),
      homeService.getCta(),
      homeService.getStatement(),
      homeService.getTeasers(),
      homeService.getPageData(),
    ]);

    expect(hero).toEqual(homeHero);
    expect(gallery).toEqual(homeGallery);
    expect(cta).toEqual(homeCta);
    expect(statement).toBe(homeStatement);
    expect(teasers).toEqual(homeTeasers);
    expect(page).toEqual({
      hero: homeHero,
      gallery: homeGallery,
      cta: homeCta,
      statement: homeStatement,
      teasers: homeTeasers,
    });
  });
});
