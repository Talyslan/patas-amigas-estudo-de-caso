"use client";

import { EmptyState } from "@/components/ui/components/EmptyState";
import { Grid } from "@/components/ui/primitives/Grid/Grid";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { DogGridItem } from "@/features/dogs/components/DogGridItem/DogGridItem";
import { DogPagination } from "@/features/dogs/components/DogPagination/DogPagination";
import { filterDogs } from "@/features/dogs/lib/filter-dogs/filter-dogs";
import type { DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import { paginate } from "@/features/dogs/lib/paginate/paginate";
import { useFavoritesList } from "@/features/dogs/store/useFavoritesStore/useFavoritesStore";
import { dogResultsStatusLabel } from "@/lib/dog-format/dog-format";
import type { Dog } from "@/types/dog";

type DogResultsProps = {
  dogs: Dog[];
  params: DogListParams;
};

export function DogResults({ dogs, params }: DogResultsProps) {
  const favorites = useFavoritesList();
  const visibleDogs = filterDogs(dogs, params, favorites);
  const result = paginate(visibleDogs, params.pagina ?? 1);

  return (
    <Stack gap="lg">
      <Stack direction="row" gap="sm" align="center" role="status" aria-live="polite">
        <Text size="sm" tone="muted">
          {dogResultsStatusLabel(result.totalItems, favorites.length)}
        </Text>
      </Stack>
      {result.totalItems > 0 ? (
        <>
          <Grid cols="three" gap="md" rows="equal">
            {result.pageItems.map((dog, index) => (
              <DogGridItem key={dog.id} dog={dog} delay={index * 0.05} layout="featured" />
            ))}
          </Grid>
          <DogPagination params={params} currentPage={result.page} totalPages={result.totalPages} />
        </>
      ) : (
        <EmptyState
          title="Nenhum cão encontrado"
          description={
            params.favoritos
              ? "Salve seus favoritos tocando no coração ou ajuste os filtros para ver mais cães."
              : "Ajuste os filtros para ver outros cães disponíveis para adoção."
          }
          action={
            <Link href="/caes" variant="primary" size="lg">
              Ver todos os cães
            </Link>
          }
        />
      )}
    </Stack>
  );
}
