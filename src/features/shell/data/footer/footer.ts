import type { SocialLink } from "@/types/navigation";
import { siteTagline } from "../site/site";

export type FooterCommitment = {
  badge: string;
  description: string;
};

export type FooterStatement = {
  title: string;
  tagline: string;
};

export type FooterCredit = {
  prefix: string;
  name: string;
  href: string;
  ariaLabel: string;
};

export const footerSocials: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@patasamigas",
    href: "https://www.instagram.com/patasamigas",
  },
  {
    label: "Facebook",
    handle: "/patasamigas",
    href: "https://www.facebook.com/patasamigas",
  },
  {
    label: "YouTube",
    handle: "@patasamigas",
    href: "https://www.youtube.com/@patasamigas",
  },
];

export const footerCommitment: FooterCommitment = {
  badge: "Adoção responsável",
  description: "Castração, vacinação e acompanhamento",
};

export const footerStatement: FooterStatement = {
  title: "Cada adoção transforma duas vidas.",
  tagline: siteTagline,
};

export const footerSectionHeadings = {
  contact: "Contato",
  socials: "Redes sociais",
  hours: "Horários",
  commitment: "Compromisso",
} as const;

export const footerCredit: FooterCredit = {
  prefix: "Criado por",
  name: "Talyslan Canabarro",
  href: "https://www.talyslan.com.br",
  ariaLabel: "Talyslan Canabarro (abre em nova aba)",
};

export const footerStudyNotice =
  "Projeto de estudo — não é real. Estudo de caso inspirado em https://www.patasamigas.org.br/.";
