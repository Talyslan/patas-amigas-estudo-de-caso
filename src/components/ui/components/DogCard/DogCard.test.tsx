import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogCard } from "@/components/ui/components/DogCard/DogCard";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Button } from "@/components/ui/primitives/Button/Button";
import { Text } from "@/components/ui/primitives/Text";
import { resetSwiperInstances } from "@/test-utils/swiper-mock";
import type { Dog } from "@/types/dog";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

const dog: Dog = {
  id: "1",
  slug: "bolinha",
  name: "Bolinha",
  breed: "SRD",
  ageYears: 2,
  size: "Médio",
  gender: "Macho",
  energy: "Alta",
  traits: ["Brincalhão"],
  description: "Adora correr atrás de bolinhas.",
  photos: [
    {
      src: "/images/dogs/bolinha.webp",
      alt: "Cachorro caramelo sorrindo ao ar livre.",
      width: 800,
      height: 1000,
    },
    {
      src: "/images/dogs/luna.webp",
      alt: "Border collie preto e branco na vegetação.",
      width: 1200,
      height: 1500,
    },
    {
      src: "/images/dogs/tofu.webp",
      alt: "Cachorro branco e castanho olhando para a câmera.",
      width: 800,
      height: 1000,
    },
    {
      src: "/images/dogs/mel.webp",
      alt: "Golden retriever correndo no campo.",
      width: 800,
      height: 1000,
    },
  ],
};

beforeEach(() => {
  resetSwiperInstances();
});

describe("DogCard component", () => {
  it("renders full dog details with a photo carousel and action slots beside the profile link", () => {
    render(
      <DogCard
        dog={dog}
        href="/caes/bolinha"
        linkIcon={
          <Text as="span" ariaHidden>
            →
          </Text>
        }
        favoriteAction={
          <Button variant="overlay" size="icon" aria-label="Favoritar Bolinha">
            Favoritar
          </Button>
        }
        adoptAction={
          <Anchor href="https://wa.me/550000000000" external>
            Quero adotar
          </Anchor>
        }
      />,
    );

    const article = screen.getByRole("article");
    expect(within(article).getByRole("heading", { level: 3, name: "Bolinha" })).toBeInTheDocument();
    expect(within(article).getByText("SRD")).toBeInTheDocument();
    expect(within(article).getByText("Jovem")).toBeInTheDocument();
    expect(within(article).getByText("Médio")).toBeInTheDocument();
    expect(within(article).getByText("Macho")).toBeInTheDocument();
    expect(within(article).getByText("Alta")).toBeInTheDocument();
    expect(within(article).queryByText("Brincalhão")).toBeNull();
    expect(within(article).getByText(dog.description)).toBeInTheDocument();

    const carousel = within(article).getByRole("region", { name: "Fotos de Bolinha" });
    expect(within(carousel).getAllByRole("img")).toHaveLength(4);
    expect(within(carousel).getByAltText(dog.photos[0].alt)).toBeInTheDocument();
    expect(within(carousel).getByText("1 / 4")).toBeInTheDocument();

    const profileLink = within(article).getByRole("link", { name: "Conhecer Bolinha" });
    expect(profileLink).toHaveAttribute("href", "/caes/bolinha");
    expect(profileLink).toHaveClass("border-2");
    expect(profileLink).toHaveClass("min-h-10");
    expect(profileLink).toHaveTextContent("Conhecer");
    expect(profileLink).not.toHaveClass("sm:whitespace-nowrap");
    expect(within(profileLink).queryByRole("link")).toBeNull();
    expect(within(profileLink).queryByRole("button")).toBeNull();

    const favoriteButton = screen.getByRole("button", { name: "Favoritar Bolinha" });
    expect(favoriteButton.closest("a")).toBeNull();

    const adoptLink = screen.getByRole("link", { name: "Quero adotar" });
    expect(adoptLink).toHaveAttribute("href", "https://wa.me/550000000000");
    expect(profileLink.contains(adoptLink)).toBe(false);
    expect(article.querySelectorAll("a a")).toHaveLength(0);
    expect(article.querySelectorAll("a button")).toHaveLength(0);
  });

  it("uses a flush edge-to-edge featured layout with overlay controls", () => {
    render(<DogCard dog={dog} href="/caes/bolinha" layout="featured" />);

    const article = screen.getByRole("article");
    expect(article).toHaveClass("p-0");
    expect(article).toHaveClass("overflow-hidden");
    const mediaFrame = within(article).getByAltText(dog.photos[0].alt).closest(".group");
    expect(mediaFrame).toHaveClass("aspect-square");
    expect(mediaFrame).not.toHaveClass("rounded-card");
    const region = within(article).getByRole("region", { name: "Fotos de Bolinha" });
    expect(region.querySelector(".absolute.bottom-0")).not.toBeNull();
    expect(within(article).getByRole("link", { name: "Conhecer Bolinha" })).toHaveTextContent(
      "Conhecer",
    );
  });

  it("omits action slots and optional adopt action when not provided", () => {
    render(<DogCard dog={dog} href="/caes/bolinha" />);

    const article = screen.getByRole("article");
    expect(within(article).queryByRole("button", { name: "Favoritar Bolinha" })).toBeNull();
    expect(within(article).queryByRole("link", { name: "Quero adotar" })).toBeNull();
    expect(within(article).getByRole("link", { name: "Conhecer Bolinha" })).toHaveAttribute(
      "href",
      "/caes/bolinha",
    );
  });

  it("renders compact cards without an image when photos are empty", () => {
    render(<DogCard dog={{ ...dog, photos: [] }} href="/caes/bolinha" compact />);

    const article = screen.getByRole("article");
    expect(within(article).queryByRole("img")).toBeNull();
    expect(within(article).getByRole("heading", { level: 3, name: "Bolinha" })).toBeInTheDocument();
  });

  it("renders compact cards with a single image and without carousel, traits, description or adopt action", () => {
    render(
      <DogCard
        dog={dog}
        href="/caes/bolinha"
        compact
        adoptAction={
          <Anchor href="https://wa.me/550000000000" external>
            Quero adotar
          </Anchor>
        }
      />,
    );

    const article = screen.getByRole("article");
    expect(within(article).queryByRole("region")).toBeNull();
    expect(within(article).queryByRole("button")).toBeNull();
    expect(within(article).getAllByRole("img")).toHaveLength(1);
    expect(within(article).getByAltText(dog.photos[0].alt)).toBeInTheDocument();
    expect(within(article).queryByText(dog.description)).toBeNull();
    expect(within(article).queryByText("Brincalhão")).toBeNull();
    expect(within(article).queryByText("Quero adotar")).toBeNull();
    expect(within(article).getByRole("heading", { level: 3, name: "Bolinha" })).toBeInTheDocument();
    expect(within(article).getByText("Jovem")).toBeInTheDocument();
    const compactLink = within(article).getByRole("link", { name: "Conhecer Bolinha" });
    expect(compactLink).toHaveAttribute("href", "/caes/bolinha");
    expect(compactLink).toHaveAttribute("aria-label", "Conhecer Bolinha");
    expect(compactLink).toHaveTextContent("Conhecer");
    expect(compactLink).toHaveClass("h-7");
  });
});
