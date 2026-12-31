import { Stack } from "@/components/ui/primitives/Stack";
import { AboutTeaser } from "@/features/home/components/AboutTeaser";
import { AdoptionTeaser } from "@/features/home/components/AdoptionTeaser";
import { FeaturedDogs } from "@/features/home/components/FeaturedDogs";
import { Hero } from "@/features/home/components/Hero";
import { HomeCta } from "@/features/home/components/HomeCta";
import { StatementBand } from "@/features/home/components/StatementBand";
import { StatsBand } from "@/features/home/components/StatsBand";
import { adoptionService, dogService, homeService, ngoService } from "@/services";

export async function HomePage() {
  const [home, dogs, ngo, adoption] = await Promise.all([
    homeService.getPageData(),
    dogService.list(),
    ngoService.getPageData(),
    adoptionService.getPageData(),
  ]);

  return (
    <Stack gap="none">
      <Hero hero={home.hero} />
      <StatsBand stats={ngo.stats} />
      <FeaturedDogs dogs={dogs} gallery={home.gallery} />
      <AboutTeaser content={ngo.content} images={ngo.images} cta={home.teasers.ngo} />
      <AdoptionTeaser intro={adoption.intro} steps={adoption.steps} cta={home.teasers.adoption} />
      <StatementBand statement={home.statement} />
      <HomeCta cta={home.cta} />
    </Stack>
  );
}
