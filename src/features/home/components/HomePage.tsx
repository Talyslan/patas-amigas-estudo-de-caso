import { Stack } from "@/components/ui/primitives/Stack";
import { AboutTeaser } from "@/features/home/components/AboutTeaser";
import { AdoptionTeaser } from "@/features/home/components/AdoptionTeaser";
import { FeaturedDogs } from "@/features/home/components/FeaturedDogs";
import { Hero } from "@/features/home/components/Hero";
import { HomeCta } from "@/features/home/components/HomeCta";
import { StatementBand } from "@/features/home/components/StatementBand";
import { StatsBand } from "@/features/home/components/StatsBand";

export function HomePage() {
  return (
    <Stack gap="none">
      <Hero />
      <StatsBand />
      <FeaturedDogs />
      <AboutTeaser />
      <AdoptionTeaser />
      <StatementBand />
      <HomeCta />
    </Stack>
  );
}
