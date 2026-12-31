import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DogDetailPage } from "@/features/dogs/components/DogDetailPage/DogDetailPage";
import { dogDetailCopy } from "@/features/dogs/data/dogs/dogs";
import { dogService } from "@/services";

type DogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await dogService.listSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dog = await dogService.getBySlug(slug);

  if (!dog) {
    return { title: "Cão não encontrado — Patas Amigas" };
  }

  return {
    title: `${dog.name} — Patas Amigas`,
    description: dog.description,
  };
}

export default async function DogPage({ params }: DogPageProps) {
  const { slug } = await params;
  const [dog, dogs] = await Promise.all([dogService.getBySlug(slug), dogService.list()]);

  if (!dog) {
    notFound();
  }

  const related = dogs.filter((candidate) => candidate.slug !== dog.slug);

  return <DogDetailPage dog={dog} related={related} copy={dogDetailCopy} />;
}
