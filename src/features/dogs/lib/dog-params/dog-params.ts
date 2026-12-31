import type { DogEnergy, DogGender, DogSize } from "@/types/dog";

export const DOG_LIST_BASE_PATH = "/caes";

export const DOG_LIST_SIZE_VALUES = ["pequeno", "medio", "grande"] as const;
export const DOG_LIST_ENERGY_VALUES = ["baixa", "media", "alta"] as const;
export const DOG_LIST_GENDER_VALUES = ["macho", "femea"] as const;

export type DogSizeFilter = (typeof DOG_LIST_SIZE_VALUES)[number];
export type DogEnergyFilter = (typeof DOG_LIST_ENERGY_VALUES)[number];
export type DogGenderFilter = (typeof DOG_LIST_GENDER_VALUES)[number];

export const DOG_LIST_QUERY_PARAM = "q";
export const DOG_LIST_PAGE_PARAM = "pagina";

export const DOG_LIST_PARAM_KEYS = [
  DOG_LIST_QUERY_PARAM,
  "porte",
  "energia",
  "sexo",
  "favoritos",
  DOG_LIST_PAGE_PARAM,
] as const;

export type DogListParamKey = (typeof DOG_LIST_PARAM_KEYS)[number];

export const DOG_LIST_FAVORITOS_VALUE = "1";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type DogListParams = {
  q?: string;
  porte?: DogSizeFilter;
  energia?: DogEnergyFilter;
  sexo?: DogGenderFilter;
  favoritos?: boolean;
  pagina?: number;
};

export const SIZE_TO_PARAM: Record<DogSize, DogSizeFilter> = {
  Pequeno: "pequeno",
  Médio: "medio",
  Grande: "grande",
};

export const PARAM_TO_SIZE: Record<DogSizeFilter, DogSize> = {
  pequeno: "Pequeno",
  medio: "Médio",
  grande: "Grande",
};

export const ENERGY_TO_PARAM: Record<DogEnergy, DogEnergyFilter> = {
  Baixa: "baixa",
  Média: "media",
  Alta: "alta",
};

export const PARAM_TO_ENERGY: Record<DogEnergyFilter, DogEnergy> = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

export const GENDER_TO_PARAM: Record<DogGender, DogGenderFilter> = {
  Macho: "macho",
  Fêmea: "femea",
};

export const PARAM_TO_GENDER: Record<DogGenderFilter, DogGender> = {
  macho: "Macho",
  femea: "Fêmea",
};

type QueryEntry = [string, string];

const isRawString = (value: RawSearchParams[string]): value is string => typeof value === "string";

const isSizeFilter = (value: string): value is DogSizeFilter =>
  (DOG_LIST_SIZE_VALUES as readonly string[]).includes(value);

const isEnergyFilter = (value: string): value is DogEnergyFilter =>
  (DOG_LIST_ENERGY_VALUES as readonly string[]).includes(value);

const isGenderFilter = (value: string): value is DogGenderFilter =>
  (DOG_LIST_GENDER_VALUES as readonly string[]).includes(value);

const readQuery = (raw: RawSearchParams): string | undefined => {
  const value = raw[DOG_LIST_QUERY_PARAM];
  if (typeof value !== "string") {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

const readFilter = <T extends string>(
  raw: RawSearchParams,
  key: DogListParamKey,
  isAllowed: (value: string) => value is T,
): T | undefined => {
  const value = raw[key];
  if (!isRawString(value)) {
    return undefined;
  }
  return isAllowed(value) ? value : undefined;
};

const readFavoritos = (raw: RawSearchParams): boolean | undefined =>
  raw.favoritos === DOG_LIST_FAVORITOS_VALUE ? true : undefined;

const readPagina = (raw: RawSearchParams): number | undefined => {
  const value = raw[DOG_LIST_PAGE_PARAM];
  if (!isRawString(value) || !/^[1-9]\d*$/.test(value)) {
    return undefined;
  }
  const pagina = Number(value);
  return Number.isSafeInteger(pagina) && pagina > 1 ? pagina : undefined;
};

export function parseDogListParams(raw: RawSearchParams): DogListParams {
  const params: DogListParams = {};
  const q = readQuery(raw);
  if (q) params.q = q;
  const porte = readFilter(raw, "porte", isSizeFilter);
  if (porte) params.porte = porte;
  const energia = readFilter(raw, "energia", isEnergyFilter);
  if (energia) params.energia = energia;
  const sexo = readFilter(raw, "sexo", isGenderFilter);
  if (sexo) params.sexo = sexo;
  const favoritos = readFavoritos(raw);
  if (favoritos) params.favoritos = favoritos;
  const pagina = readPagina(raw);
  if (pagina) params.pagina = pagina;
  return params;
}

const toCanonicalEntries = (params: DogListParams): QueryEntry[] => {
  const entries: QueryEntry[] = [];
  const q = params.q?.trim();
  if (q) entries.push([DOG_LIST_QUERY_PARAM, q]);
  if (params.porte) entries.push(["porte", params.porte]);
  if (params.energia) entries.push(["energia", params.energia]);
  if (params.sexo) entries.push(["sexo", params.sexo]);
  if (params.favoritos === true) entries.push(["favoritos", DOG_LIST_FAVORITOS_VALUE]);
  if (params.pagina !== undefined && Number.isSafeInteger(params.pagina) && params.pagina > 1) {
    entries.push([DOG_LIST_PAGE_PARAM, String(params.pagina)]);
  }
  return entries;
};

const buildHrefFromEntries = (entries: QueryEntry[]): string => {
  const query = entries.map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join("&");
  return query.length === 0 ? DOG_LIST_BASE_PATH : `${DOG_LIST_BASE_PATH}?${query}`;
};

export function buildDogListHref(params: DogListParams, patch?: Partial<DogListParams>): string {
  const merged: DogListParams = { ...params, ...patch };
  return buildHrefFromEntries(toCanonicalEntries(merged));
}

const readRawEntries = (raw: RawSearchParams): QueryEntry[] | undefined => {
  const entries: QueryEntry[] = [];
  for (const [key, value] of Object.entries(raw)) {
    if (value === undefined) {
      continue;
    }
    if (typeof value !== "string") {
      return undefined;
    }
    entries.push([key, value]);
  }
  return entries;
};

const rawMatchesEntries = (raw: RawSearchParams, canonical: QueryEntry[]): boolean => {
  const entries = readRawEntries(raw);
  if (!entries || entries.length !== canonical.length) {
    return false;
  }
  return entries.every(([key, value], index) => {
    const [canonicalKey, canonicalValue] = canonical[index];
    return key === canonicalKey && value === canonicalValue;
  });
};

export type DogListCanonicalizeOptions = {
  pageCount: number;
};

export type CanonicalDogListParams = {
  params: DogListParams;
  href: string;
  redirectTo?: string;
};

const normalizePageCount = (pageCount: number): number =>
  Number.isFinite(pageCount) ? Math.max(1, Math.floor(pageCount)) : 1;

export function canonicalizeDogListParams(
  raw: RawSearchParams,
  options: DogListCanonicalizeOptions,
): CanonicalDogListParams {
  const pageCount = normalizePageCount(options.pageCount);
  const params: DogListParams = { ...parseDogListParams(raw) };
  if (params.pagina !== undefined) {
    if (pageCount <= 1) {
      delete params.pagina;
    } else if (params.pagina > pageCount) {
      params.pagina = pageCount;
    }
  }
  const entries = toCanonicalEntries(params);
  const href = buildHrefFromEntries(entries);
  const redirectTo = rawMatchesEntries(raw, entries) ? undefined : href;
  return { params, href, redirectTo };
}

export function hasActiveDogFilter(params: DogListParams): boolean {
  return Boolean(
    params.q?.trim() || params.porte || params.energia || params.sexo || params.favoritos,
  );
}
