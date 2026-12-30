import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DogDetailPage } from "@/features/dogs/components/DogDetailPage";
import { dogSlugs, dogs, getDogBySlug } from "@/features/dogs/data/dogs";
import { siteName } from "@/features/shell/data/site";

type DogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return dogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dog = getDogBySlug(slug);

  if (!dog) {
    return { title: `Cão não encontrado — ${siteName}` };
  }

  return {
    title: `${dog.name} — ${siteName}`,
    description: dog.description,
  };
}

export default async function DogPage({ params }: DogPageProps) {
  const { slug } = await params;
  const dog = getDogBySlug(slug);

  if (!dog) {
    notFound();
  }

  const related = dogs.filter((candidate) => candidate.slug !== dog.slug);

  return <DogDetailPage dog={dog} related={related} />;
}
