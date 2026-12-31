import type { Dog } from "@/types/dog";
import {
  PARAM_TO_ENERGY,
  PARAM_TO_GENDER,
  PARAM_TO_SIZE,
  type DogListParams,
} from "../dog-params/dog-params";

const normalizeText = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const matchesQuery = (dog: Dog, normalizedQuery: string): boolean => {
  const fields = [dog.name, dog.breed, dog.description, ...dog.traits];
  return fields.some((field) => normalizeText(field).includes(normalizedQuery));
};

export function filterDogs(
  dogs: Dog[],
  params: DogListParams,
  favoriteIds: readonly string[] = [],
): Dog[] {
  const size = params.porte ? PARAM_TO_SIZE[params.porte] : undefined;
  const energy = params.energia ? PARAM_TO_ENERGY[params.energia] : undefined;
  const gender = params.sexo ? PARAM_TO_GENDER[params.sexo] : undefined;
  const favorites = params.favoritos === true ? new Set(favoriteIds) : undefined;
  const query = params.q?.trim();
  const normalizedQuery = query ? normalizeText(query) : undefined;

  return dogs.filter((dog) => {
    if (size && dog.size !== size) {
      return false;
    }
    if (energy && dog.energy !== energy) {
      return false;
    }
    if (gender && dog.gender !== gender) {
      return false;
    }
    if (favorites && !favorites.has(dog.id)) {
      return false;
    }
    if (normalizedQuery && !matchesQuery(dog, normalizedQuery)) {
      return false;
    }
    return true;
  });
}
