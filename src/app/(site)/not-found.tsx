import { NotFoundDocumentTitle } from "@/features/shell/components/NotFoundDocumentTitle";
import { NotFoundPage } from "@/features/shell/components/NotFoundPage/NotFoundPage";
import { siteService } from "@/services";

export default async function NotFound() {
  const notFound = await siteService.getNotFound();

  return (
    <>
      <NotFoundDocumentTitle
        siteTitle={notFound.siteTitle}
        dogNotFoundTitle={notFound.dogNotFoundTitle}
      />
      <NotFoundPage copy={notFound.copy} image={notFound.image} />
    </>
  );
}
