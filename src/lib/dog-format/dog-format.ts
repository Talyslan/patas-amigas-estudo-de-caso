import type { Dog, DogEnergy, DogGender, DogSize } from "@/types/dog";

export type DogFactKey = "age" | "size" | "gender" | "energy";

export type DogFactTone = "clay" | "ochre" | "neutral" | "moss";

export type DogFact = {
  key: DogFactKey;
  label: string;
  tone: DogFactTone;
};

const energyLabels: Record<DogEnergy, string> = {
  Baixa: "Energia baixa",
  Média: "Energia média",
  Alta: "Energia alta",
};

const sizeLabels: Record<DogSize, string> = {
  Pequeno: "Tamanho pequeno",
  Médio: "Tamanho médio",
  Grande: "Tamanho grande",
};

const genderLabels: Record<DogGender, string> = {
  Macho: "Sexo masculino",
  Fêmea: "Sexo feminino",
};

export function ageLabel(ageYears: number): string {
  return `${ageYears} ${ageYears === 1 ? "ano" : "anos"}`;
}

export function getDogFacts(dog: Dog): DogFact[] {
  return [
    { key: "age", label: `Idade: ${ageLabel(dog.ageYears)}`, tone: "clay" },
    { key: "size", label: sizeLabels[dog.size], tone: "ochre" },
    { key: "gender", label: genderLabels[dog.gender], tone: "neutral" },
    { key: "energy", label: energyLabels[dog.energy], tone: "moss" },
  ];
}

function ageStageLabel(ageYears: number): string {
  if (ageYears <= 2) return "Jovem";
  if (ageYears <= 6) return "Adulto";
  return "Sênior";
}

export function getDogCardFacts(dog: Dog): DogFact[] {
  return [
    { key: "age", label: ageStageLabel(dog.ageYears), tone: "clay" },
    { key: "size", label: dog.size, tone: "ochre" },
    { key: "gender", label: dog.gender, tone: "neutral" },
    { key: "energy", label: dog.energy, tone: "moss" },
  ];
}

export function dogCountLabel(count: number): string {
  return count === 1 ? "1 cão encontrado" : `${count} cães encontrados`;
}

export function dogResultsStatusLabel(count: number, favoritesCount: number): string {
  const favoritesLabel =
    favoritesCount > 0
      ? ` · ${favoritesCount} ${favoritesCount === 1 ? "favorito salvo" : "favoritos salvos"}`
      : "";
  return `${dogCountLabel(count)}${favoritesLabel}`;
}
