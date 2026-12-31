import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/components/ui/primitives/Link/Link";
import { Nav } from "@/components/ui/primitives/Nav";
import { Stack } from "@/components/ui/primitives/Stack";
import { Text } from "@/components/ui/primitives/Text";
import { buildDogListHref, type DogListParams } from "@/features/dogs/lib/dog-params/dog-params";
import { withDogResultsAnchor } from "@/features/dogs/lib/results-anchor/results-anchor";

type DogPaginationProps = {
  params: DogListParams;
  currentPage: number;
  totalPages: number;
};

export function DogPagination({ params, currentPage, totalPages }: DogPaginationProps) {
  const hrefFor = (page: number) =>
    withDogResultsAnchor(buildDogListHref(params, { pagina: page === 1 ? undefined : page }));
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <Nav ariaLabel="Paginação">
      <Stack direction="row" gap="sm" align="center" justify="center" wrap>
        {currentPage > 1 ? (
          <Link href={hrefFor(currentPage - 1)} variant="ghost" size="sm">
            <ArrowLeft size={16} aria-hidden="true" />
            Anterior
          </Link>
        ) : (
          <Text as="span" size="sm" tone="muted">
            Anterior
          </Text>
        )}
        {pages.map((page) => (
          <Link
            key={page}
            href={hrefFor(page)}
            variant="chip"
            size="sm"
            active={page === currentPage}
          >
            {String(page)}
          </Link>
        ))}
        {currentPage < totalPages ? (
          <Link href={hrefFor(currentPage + 1)} variant="ghost" size="sm">
            Próxima
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <Text as="span" size="sm" tone="muted">
            Próxima
          </Text>
        )}
      </Stack>
    </Nav>
  );
}
