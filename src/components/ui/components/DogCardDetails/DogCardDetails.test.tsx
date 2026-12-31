import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DogCardDetails } from "@/components/ui/components/DogCardDetails/DogCardDetails";
import { Anchor } from "@/components/ui/primitives/Anchor";
import { Text } from "@/components/ui/primitives/Text";
import type { Dog } from "@/types/dog";

const dog: Dog = {
  id: "3",
  slug: "tofu",
  name: "Tofu",
  breed: "Pinscher",
  ageYears: 1,
  size: "Pequeno",
  gender: "Macho",
  energy: "Média",
  traits: ["Curioso", "Carinhoso"],
  description: "Pequeno no tamanho e gigante no coração.",
  photos: [
    {
      src: "/images/dogs/tofu.webp",
      alt: "Cachorro pequeno branco e castanho.",
      width: 800,
      height: 1000,
    },
  ],
};

describe("DogCardDetails component", () => {
  it("renders informative facts, traits, description, profile link and adopt action", () => {
    render(
      <DogCardDetails
        dog={dog}
        href="/caes/tofu"
        linkIcon={
          <Text as="span" ariaHidden>
            →
          </Text>
        }
        adoptAction={
          <Anchor href="https://wa.me/550000000000" external>
            Quero adotar
          </Anchor>
        }
      />,
    );

    expect(screen.getByRole("heading", { level: 3, name: "Tofu" })).toBeInTheDocument();
    expect(screen.getByText("Pinscher")).toBeInTheDocument();
    expect(screen.getByText("Jovem")).toBeInTheDocument();
    expect(screen.getByText("Pequeno")).toBeInTheDocument();
    expect(screen.getByText("Macho")).toBeInTheDocument();
    expect(screen.getByText("Média")).toBeInTheDocument();
    expect(screen.queryByText("Curioso")).toBeNull();
    expect(screen.queryByText("Carinhoso")).toBeNull();
    expect(screen.getByText(dog.description)).toBeInTheDocument();
    const profileLink = screen.getByRole("link", { name: "Conhecer Tofu" });
    expect(profileLink).toHaveAttribute("href", "/caes/tofu");
    expect(profileLink).toHaveTextContent("Conhecer");
    expect(profileLink).toHaveClass("min-h-10");
    expect(screen.getByRole("link", { name: "Quero adotar" })).toHaveAttribute(
      "href",
      "https://wa.me/550000000000",
    );
  });

  it("omits traits, description and adopt action in compact mode", () => {
    render(
      <DogCardDetails
        dog={dog}
        href="/caes/tofu"
        compact
        adoptAction={
          <Anchor href="https://wa.me/550000000000" external>
            Quero adotar
          </Anchor>
        }
      />,
    );

    expect(screen.getByRole("heading", { level: 3, name: "Tofu" })).toBeInTheDocument();
    expect(screen.getByText("Jovem")).toBeInTheDocument();
    expect(screen.queryByText("Curioso")).toBeNull();
    expect(screen.queryByText(dog.description)).toBeNull();
    expect(screen.queryByRole("link", { name: "Quero adotar" })).toBeNull();
    const compactLink = screen.getByRole("link", { name: "Conhecer Tofu" });
    expect(compactLink).toHaveAttribute("href", "/caes/tofu");
    expect(compactLink).toHaveAttribute("aria-label", "Conhecer Tofu");
    expect(compactLink).toHaveTextContent("Conhecer");
    expect(compactLink).toHaveClass("h-7");
  });

  it("omits the adopt action when none is provided", () => {
    render(<DogCardDetails dog={dog} href="/caes/tofu" />);

    expect(screen.queryByRole("link", { name: "Quero adotar" })).toBeNull();
    expect(screen.getByRole("link", { name: "Conhecer Tofu" })).toBeInTheDocument();
  });
});
