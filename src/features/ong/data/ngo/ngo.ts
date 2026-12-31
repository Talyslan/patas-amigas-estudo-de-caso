import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";

export type NgoIconKey = "dog" | "heart" | "shield" | "users" | "paw";

export type NgoContent = {
  eyebrow: string;
  title: string;
  description: string;
  paragraphs: string[];
};

export type NgoStat = {
  id: string;
  value: string;
  label: string;
  iconKey: NgoIconKey;
};

export type NgoCommitment = {
  id: string;
  title: string;
  description: string;
  iconKey: NgoIconKey;
};

export const ngoContent: NgoContent = {
  eyebrow: "Sobre a ONG",
  title: "Uma rede de cuidado feita por pessoas que amam cães",
  description:
    "A Patas Amigas resgata, reabilita e encontra lares para cães em situação de abandono. Cada adoção acompanhada de perto transforma duas vidas: a do cão e a da família.",
  paragraphs: [
    "Trabalhamos com castração, vacinação, microchipagem e orientação para adoção responsável. Nossos cães ficam em lares temporários e no canil da ONG, recebendo carinho e acompanhamento veterinário até encontrarem seu lar definitivo.",
  ],
};

export const ngoStats: NgoStat[] = [
  { id: "rescued", value: "+45", label: "cães acolhidos e cuidados", iconKey: "dog" },
  { id: "adoptions", value: "+320", label: "adoções responsáveis realizadas", iconKey: "heart" },
  { id: "years", value: "12", label: "anos protegendo animais", iconKey: "shield" },
  { id: "volunteers", value: "80+", label: "voluntários apaixonados", iconKey: "users" },
];

export const ngoCommitments: NgoCommitment[] = [
  {
    id: "responsible-adoption",
    title: "Adoção responsável",
    description: "Orientação e acompanhamento de perto em cada adoção.",
    iconKey: "shield",
  },
  {
    id: "health-care",
    title: "Cuidado contínuo",
    description: "Castração, vacinação e acompanhamento",
    iconKey: "paw",
  },
];

export const ngoImages = {
  hero: {
    src: "/images/editorial/hero-ong.webp",
    alt: "Duas pessoas abraçadas ao seu cachorro de estimação.",
    width: 1800,
    height: 1200,
  },
  story: {
    src: "/images/editorial/story-ngo.webp",
    alt: "Momento afetuoso durante a adoção de um cão cego.",
    width: 1200,
    height: 1500,
  },
  community: {
    src: "/images/editorial/community.webp",
    alt: "Passeadores de cães aproveitando um passeio ensolarado ao ar livre.",
    width: 1200,
    height: 900,
  },
} satisfies Record<"hero" | "story" | "community", LocalImage>;

export const ngoHero: LocalImage = ngoImages.hero;

export const ngoStoryHeading = "Nossa história";

export const ngoStatsHeading = {
  eyebrow: "Nossos números",
  title: "Impacto construído em rede",
  description: "Cada número representa cuidado, resgate e novas famílias.",
};

export const ngoCommunityCta = {
  title: "Faça parte dessa rede",
  primaryCta: { href: "/adocao", label: "Como adotar" },
  secondaryCta: { href: "/caes", label: "Ver cães" },
} satisfies {
  title: string;
  primaryCta: NavLink;
  secondaryCta: NavLink;
};
