import type { LocalImage } from "./media";

export type DogSize = "Pequeno" | "Médio" | "Grande";

export type DogEnergy = "Baixa" | "Média" | "Alta";

export type DogGender = "Macho" | "Fêmea";

export type Dog = {
  id: string;
  slug: string;
  name: string;
  breed: string;
  ageYears: number;
  size: DogSize;
  gender: DogGender;
  energy: DogEnergy;
  traits: string[];
  description: string;
  photos: LocalImage[];
};
