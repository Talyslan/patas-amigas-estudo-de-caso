import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";

export const siteName = "Patas Amigas";

export const siteBrand: NavLink = { href: "/", label: siteName };

export const siteTitle = "Patas Amigas — ONG de adoção de cães";

export const dogNotFoundTitle = `Cão não encontrado — ${siteName}`;

export const siteDescription =
  "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.";

export const siteMetadata = {
  title: siteTitle,
  description: siteDescription,
};

export const siteTagline = "Patas Amigas — todo cão merece um lar cheio de amor.";

export const siteClosing = {
  prefix: "Feito com",
  suffix: "para quem adota",
};

export const siteCopyright = "© 2026 Patas Amigas";

export const notFoundCopy = {
  eyebrow: "Página não encontrada",
  title: "Esta página saiu para passear",
  description:
    "Não encontramos o que você procurava, mas ainda há muitos cães esperando por um lar.",
  primaryCta: { href: "/", label: "Voltar ao início" },
  secondaryCta: { href: "/caes", label: "Ver cães para adoção" },
} satisfies {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
};

export const notFoundImage: LocalImage = {
  src: "/images/editorial/cta-home.webp",
  alt: "Cachorro marrom feliz aproveitando um dia ensolarado ao ar livre.",
  width: 1800,
  height: 1000,
};
