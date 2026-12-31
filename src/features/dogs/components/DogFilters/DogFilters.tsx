import { Link } from "@/components/ui/primitives/Link/Link";
import { Stack } from "@/components/ui/primitives/Stack";
import {
  DogFilterChipGroup,
  type DogFilterOption,
} from "@/features/dogs/components/DogFilterChipGroup";
import {
  buildDogListHref,
  DOG_LIST_BASE_PATH,
  DOG_LIST_FAVORITOS_VALUE,
  hasActiveDogFilter,
  type DogEnergyFilter,
  type DogGenderFilter,
  type DogListParams,
  type DogSizeFilter,
} from "@/features/dogs/lib/dog-params/dog-params";
import { withDogResultsAnchor } from "@/features/dogs/lib/results-anchor/results-anchor";

const sizeOptions: DogFilterOption<DogSizeFilter>[] = [
  { value: "pequeno", label: "Pequeno" },
  { value: "medio", label: "Médio" },
  { value: "grande", label: "Grande" },
];

const energyOptions: DogFilterOption<DogEnergyFilter>[] = [
  { value: "baixa", label: "Baixa" },
  { value: "media", label: "Média" },
  { value: "alta", label: "Alta" },
];

const genderOptions: DogFilterOption<DogGenderFilter>[] = [
  { value: "macho", label: "Macho" },
  { value: "femea", label: "Fêmea" },
];

const favoriteOptions: DogFilterOption<typeof DOG_LIST_FAVORITOS_VALUE>[] = [
  { value: DOG_LIST_FAVORITOS_VALUE, label: "Favoritos" },
];

type DogFiltersProps = {
  params: DogListParams;
};

export function DogFilters({ params }: DogFiltersProps) {
  return (
    <Stack gap="lg">
      <DogFilterChipGroup
        label="Tamanho"
        allLabel="Todos"
        options={sizeOptions}
        activeValue={params.porte}
        hrefFor={(porte) =>
          withDogResultsAnchor(buildDogListHref(params, { porte, pagina: undefined }))
        }
      />
      <DogFilterChipGroup
        label="Energia"
        allLabel="Todas"
        options={energyOptions}
        activeValue={params.energia}
        hrefFor={(energia) =>
          withDogResultsAnchor(buildDogListHref(params, { energia, pagina: undefined }))
        }
      />
      <DogFilterChipGroup
        label="Sexo"
        allLabel="Todos"
        options={genderOptions}
        activeValue={params.sexo}
        hrefFor={(sexo) =>
          withDogResultsAnchor(buildDogListHref(params, { sexo, pagina: undefined }))
        }
      />
      <DogFilterChipGroup
        label="Favoritos"
        options={favoriteOptions}
        activeValue={params.favoritos ? DOG_LIST_FAVORITOS_VALUE : undefined}
        ariaLabel="Filtrar por favoritos"
        hrefFor={(value) =>
          withDogResultsAnchor(
            buildDogListHref(params, {
              favoritos: value === DOG_LIST_FAVORITOS_VALUE ? true : undefined,
              pagina: undefined,
            }),
          )
        }
      />
      {hasActiveDogFilter(params) ? (
        <Stack direction="row" justify="end" align="center">
          <Link href={DOG_LIST_BASE_PATH} variant="ghost" size="sm">
            Limpar filtros
          </Link>
        </Stack>
      ) : null}
    </Stack>
  );
}
