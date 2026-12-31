import { siteContact } from "@/config/contact/contact";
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
import { mockApiResponse } from "./mock-api";

export type SiteInfo = {
  name: string;
  brand: typeof siteBrand;
  title: string;
  description: string;
  metadata: typeof siteMetadata;
  tagline: string;
  closing: typeof siteClosing;
  copyright: string;
  notFoundCopy: typeof notFoundCopy;
  notFoundImage: typeof notFoundImage;
  dogNotFoundTitle: string;
};

export type SiteNavigation = {
  primaryNav: typeof primaryNav;
  headerCta: typeof headerCta;
  footerNavGroup: typeof footerNavGroup;
};

export type SiteFooterData = {
  socials: typeof footerSocials;
  commitment: typeof footerCommitment;
  statement: typeof footerStatement;
  sectionHeadings: typeof footerSectionHeadings;
  credit: typeof footerCredit;
  studyNotice: string;
};

export type SiteContact = typeof siteContact;

export type SiteChrome = {
  site: SiteInfo;
  navigation: SiteNavigation;
  footer: SiteFooterData;
  contact: SiteContact;
};

export type SiteNotFoundData = {
  copy: typeof notFoundCopy;
  image: typeof notFoundImage;
  siteTitle: string;
  dogNotFoundTitle: string;
};

export class SiteService {
  async getSite(): Promise<SiteInfo> {
    return mockApiResponse({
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
  }

  async getMetadata(): Promise<typeof siteMetadata> {
    return mockApiResponse(siteMetadata);
  }

  async getNavigation(): Promise<SiteNavigation> {
    return mockApiResponse({ primaryNav, headerCta, footerNavGroup });
  }

  async getFooter(): Promise<SiteFooterData> {
    return mockApiResponse({
      socials: footerSocials,
      commitment: footerCommitment,
      statement: footerStatement,
      sectionHeadings: footerSectionHeadings,
      credit: footerCredit,
      studyNotice: footerStudyNotice,
    });
  }

  async getContact(): Promise<SiteContact> {
    return mockApiResponse(siteContact);
  }

  async getChrome(): Promise<SiteChrome> {
    const [site, navigation, footer, contact] = await Promise.all([
      this.getSite(),
      this.getNavigation(),
      this.getFooter(),
      this.getContact(),
    ]);
    return { site, navigation, footer, contact };
  }

  async getNotFound(): Promise<SiteNotFoundData> {
    return mockApiResponse({
      copy: notFoundCopy,
      image: notFoundImage,
      siteTitle,
      dogNotFoundTitle,
    });
  }
}

export const siteService = new SiteService();
