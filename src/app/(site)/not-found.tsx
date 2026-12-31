import { NotFoundDocumentTitle } from "@/features/shell/components/NotFoundDocumentTitle";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage/NotFoundPage";

export default function NotFound() {
  return (
    <>
      <NotFoundDocumentTitle
        siteTitle="Patas Amigas — ONG de adoção de cães"
        dogNotFoundTitle="Cão não encontrado — Patas Amigas"
      />
      <NotFoundPage />
    </>
  );
}
