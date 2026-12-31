"use client";

import { useState } from "react";
import { ArrowRight, Heart, WhatsappLogo } from "@phosphor-icons/react";
import { DogCard } from "@/components/ui/components/DogCard/DogCard";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Button } from "@/components/ui/primitives/Button/Button";
import { MotionPop } from "@/components/ui/primitives/MotionPop";
import {
  useIsFavorite,
  useToggleFavorite,
} from "@/features/dogs/store/useFavoritesStore/useFavoritesStore";
import { adoptionWhatsAppHref } from "@/lib/whatsapp/whatsapp";
import type { Dog } from "@/types/dog";

type DogGridItemProps = {
  dog: Dog;
  delay?: number;
  layout?: "vertical" | "featured";
};

export function DogGridItem({ dog, delay, layout }: DogGridItemProps) {
  const isFavorite = useIsFavorite(dog.id);
  const toggleFavorite = useToggleFavorite();
  const [favoritePulse, setFavoritePulse] = useState(0);

  const handleToggleFavorite = () => {
    toggleFavorite(dog.id);
    setFavoritePulse((pulse) => pulse + 1);
  };

  return (
    <DogCard
      dog={dog}
      href={`/caes/${dog.slug}`}
      delay={delay}
      layout={layout}
      linkIcon={<ArrowRight size={14} aria-hidden="true" />}
      favoriteAction={
        <Button
          variant="overlay"
          size="icon"
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remover ${dog.name} dos favoritos` : `Favoritar ${dog.name}`}
          onClick={handleToggleFavorite}
        >
          <MotionPop trigger={favoritePulse}>
            <Heart size={20} weight={isFavorite ? "fill" : "regular"} aria-hidden="true" />
          </MotionPop>
        </Button>
      }
      adoptAction={
        <Anchor
          href={adoptionWhatsAppHref(dog.name)}
          variant="primary"
          size="sm"
          external
          ariaLabel={`Adotar ${dog.name}`}
        >
          <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
          Adotar
        </Anchor>
      }
    />
  );
}
