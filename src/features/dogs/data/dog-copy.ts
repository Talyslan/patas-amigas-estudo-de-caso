import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";

export type DogListingCopy = {
  eyebrow: string;
  title: string;
  description: string;
  resultsHeading: string;
};

export type DogListingBanner = {
  eyebrow: string;
  title: string;
  description: string;
  image: LocalImage;
};

export const dogListingCopy: DogListingCopy = {
  eyebrow: "Galeria de adoção",
  title: "Conheça nossos cães",
  description:
    "Cada um tem nome, história e personalidade. Filtre por porte e escolha quem você quer conhecer melhor.",
  resultsHeading: "Cães disponíveis para adoção",
};

export const dogListingBanner: DogListingBanner = {
  eyebrow: dogListingCopy.eyebrow,
  title: dogListingCopy.title,
  description: dogListingCopy.description,
  image: {
    src: "/images/editorial/community.webp",
    alt: "Passeadores de cães aproveitando um passeio ensolarado ao ar livre.",
    width: 1200,
    height: 900,
  },
};

export const dogDetailCopy = {
  backLink: { href: "/caes", label: "Todos os cães" },
  adoptCtaLabel: "Quero adotar",
  secondaryCta: { href: "/adocao", label: "Como funciona a adoção" },
  relatedTitle: "Outros cães para conhecer",
} satisfies {
  backLink: NavLink;
  adoptCtaLabel: string;
  secondaryCta: NavLink;
  relatedTitle: string;
};
