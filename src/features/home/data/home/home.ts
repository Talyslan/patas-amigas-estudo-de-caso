import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";
import { dogListingCopy } from "@/features/dogs/data/dogs/dogs";

export type HomeHeroBadge = {
  id: string;
  label: string;
};

export type HomeHero = {
  badges: HomeHeroBadge[];
  title: string;
  description: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
  image: LocalImage;
};

export type HomeGallerySection = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: NavLink;
};

export type HomeWhatsAppCta = {
  label: string;
  kind: "whatsapp";
};

export type HomeCta = {
  title: string;
  description: string;
  primaryCta: HomeWhatsAppCta;
  secondaryCta: NavLink;
  image: LocalImage;
};

export const homeHero: HomeHero = {
  badges: [{ id: "responsible-adoption", label: "Adoção responsável" }],
  title: "Um novo melhor amigo está esperando por você",
  description:
    "Conheça os cães resgatados pela nossa ONG, descubra a história de cada um e encontre o companheiro perfeito para a sua família.",
  primaryCta: { href: "/caes", label: "Ver cães para adoção" },
  secondaryCta: { href: "/ong", label: "Conhecer a ONG" },
  image: {
    src: "/images/editorial/hero-home.webp",
    alt: "Mulher ajoelhada no gramado abraçando um cachorro.",
    width: 2000,
    height: 1400,
  },
};

export const homeGallery: HomeGallerySection = {
  id: "caes",
  eyebrow: dogListingCopy.eyebrow,
  title: dogListingCopy.title,
  description: dogListingCopy.description,
  cta: { href: "/caes", label: "Ver todos os cães" },
};

export const homeCta: HomeCta = {
  title: "Pronto para dar um lar a um novo amigo?",
  description:
    "Visite nossa galeria, escolha com o coração e fale com a equipe da Patas Amigas. A adoção responsável muda vidas todos os dias.",
  primaryCta: { label: "Quero adotar um cão", kind: "whatsapp" },
  secondaryCta: { href: "/adocao", label: "Como adotar" },
  image: {
    src: "/images/editorial/cta-home.webp",
    alt: "Cachorro marrom feliz aproveitando um dia ensolarado ao ar livre.",
    width: 1800,
    height: 1000,
  },
};

export const homeStatement = "Cada adoção transforma duas vidas.";

export const homeTeasers = {
  dogs: homeGallery.cta,
  ngo: { href: "/ong", label: "Conhecer a ONG" },
  adoption: { href: "/adocao", label: "Como adotar" },
} satisfies Record<"dogs" | "ngo" | "adoption", NavLink>;
