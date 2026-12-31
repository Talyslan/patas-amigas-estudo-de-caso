import { Stack } from "@/components/ui/primitives/Stack";
import { AboutTeaser } from "@/features/home/components/AboutTeaser";
import { AdoptionTeaser } from "@/features/home/components/AdoptionTeaser";
import { FeaturedDogs } from "@/features/home/components/FeaturedDogs";
import { Hero } from "@/features/home/components/Hero";
import { HomeCta } from "@/features/home/components/HomeCta";
import { StatementBand } from "@/features/home/components/StatementBand";
import { StatsBand } from "@/features/home/components/StatsBand";
import { adoptionIntro, adoptionSteps } from "@/features/adoption/data/adoption/adoption";
import { homeCta, homeGallery, homeHero, homeStatement, homeTeasers } from "@/features/home/data/home/home";
import { ngoContent, ngoImages, ngoStats } from "@/features/ong/data/ngo/ngo";
import { dogService } from "@/services";

export async function HomePage() {
  const dogs = await dogService.list();

  return (
    <Stack gap="none">
      <Hero hero={homeHero} />
      <StatsBand stats={ngoStats} />
      <FeaturedDogs dogs={dogs} gallery={homeGallery} />
      <AboutTeaser content={ngoContent} images={ngoImages} cta={homeTeasers.ngo} />
      <AdoptionTeaser intro={adoptionIntro} steps={adoptionSteps} cta={homeTeasers.adoption} />
      <StatementBand statement={homeStatement} />
      <HomeCta cta={homeCta} />
    </Stack>
  );
}
