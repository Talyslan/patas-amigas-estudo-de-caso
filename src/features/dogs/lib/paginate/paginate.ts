export const DOG_LIST_PER_PAGE = 24;

export type PaginatedResult<T> = {
  page: number;
  totalPages: number;
  totalItems: number;
  pageItems: T[];
  hasPrev: boolean;
  hasNext: boolean;
};

export function totalPagesFor(count: number, perPage: number = DOG_LIST_PER_PAGE): number {
  return Math.max(1, Math.ceil(count / perPage));
}

export function paginate<T>(
  items: T[],
  page: number,
  perPage: number = DOG_LIST_PER_PAGE,
): PaginatedResult<T> {
  const totalItems = Math.max(0, items.length);
  const totalPages = totalPagesFor(totalItems, perPage);
  const requestedPage = Number.isFinite(page) ? Math.trunc(page) : 1;
  const safePage = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (safePage - 1) * perPage;
  return {
    page: safePage,
    totalPages,
    totalItems,
    pageItems: items.slice(start, start + perPage),
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
  };
}
