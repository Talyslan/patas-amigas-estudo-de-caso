export const DOG_RESULTS_ID = "caes-resultados";

export function withDogResultsAnchor(href: string): string {
  return `${href}#${DOG_RESULTS_ID}`;
}
