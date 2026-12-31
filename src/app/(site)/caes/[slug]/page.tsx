import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DogDetailPage } from "@/features/dogs/components/DogDetailPage/DogDetailPage";
import { dogService, siteService } from "@/services";

type DogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await dogService.listSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [detail, site] = await Promise.all([
    dogService.getDetailPageData(slug),
    siteService.getSite(),
  ]);

  if (!detail) {
    return { title: site.dogNotFoundTitle };
  }

  return {
    title: `${detail.dog.name} — ${site.name}`,
    description: detail.dog.description,
  };
}

export default async function DogPage({ params }: DogPageProps) {
  const { slug } = await params;
  const detail = await dogService.getDetailPageData(slug);

  if (!detail) {
    notFound();
  }

  return <DogDetailPage dog={detail.dog} related={detail.related} copy={detail.copy} />;
}
