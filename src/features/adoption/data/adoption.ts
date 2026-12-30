import type { LocalImage } from "@/types/media";
import type { NavLink } from "@/types/navigation";

export type AdoptionIconKey = "clipboard" | "chat" | "house";

export type AdoptionIntro = {
  eyebrow: string;
  title: string;
  description: string;
};

export type AdoptionStep = {
  step: 1 | 2 | 3;
  title: string;
  description: string;
  iconKey: AdoptionIconKey;
};

export const adoptionIntro: AdoptionIntro = {
  eyebrow: "Como adotar",
  title: "Adotar em três passos simples",
  description:
    "Nosso processo é pensado para garantir que o cão e a nova família sejam felizes juntos.",
};

export const adoptionSteps: AdoptionStep[] = [
  {
    step: 1,
    title: "Escolha seu cão",
    description:
      "Explore a galeria, leia a história e as características de cada cão e salve os favoritos.",
    iconKey: "clipboard",
  },
  {
    step: 2,
    title: "Converse com a ONG",
    description:
      "Fale com nossa equipe para tirar dúvidas, contar sobre sua rotina e agendar uma visita.",
    iconKey: "chat",
  },
  {
    step: 3,
    title: "Leve para casa",
    description:
      "Após a entrevista e a visita, assine o termo de adoção responsável e receba acompanhamento.",
    iconKey: "house",
  },
];

export const adoptionHero: LocalImage = {
  src: "/images/editorial/hero-adoption.webp",
  alt: "Família sentada em um tapete olhando para um cachorro marrom.",
  width: 1800,
  height: 1200,
};

export const adoptionStepsHeading = {
  eyebrow: "Passo a passo",
  title: "Como funciona a adoção",
};

export const adoptionGuidance = {
  title: "Orientação para adoção responsável",
  cta: { href: "/ong", label: "Conhecer a ONG" },
} satisfies {
  title: string;
  cta: NavLink;
};

export const adoptionFinalCta = {
  title: "Pronto para conhecer os cães?",
  cta: { href: "/caes", label: "Ver cães para adoção" },
} satisfies {
  title: string;
  cta: NavLink;
};
