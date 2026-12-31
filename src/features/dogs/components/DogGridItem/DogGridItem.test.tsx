import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogGridItem } from "@/features/dogs/components/DogGridItem/DogGridItem";
import { dogs } from "@/features/dogs/data/dogs/dogs";
import { useFavoritesStore } from "@/features/dogs/store/useFavoritesStore/useFavoritesStore";
import { adoptionWhatsAppHref } from "@/lib/whatsapp/whatsapp";
import { resetFavoritesStore } from "@/test-utils/favorites";
import { resetSwiperInstances } from "@/test-utils/swiper-mock";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

beforeEach(() => {
  resetFavoritesStore();
  resetSwiperInstances();
});

describe("DogGridItem component", () => {
  it("renders the full dog card with facts, gallery and profile link", () => {
    render(<DogGridItem dog={dogs[0]} />);

    const article = screen.getByRole("article");
    expect(within(article).getByRole("heading", { level: 3, name: "Bolinha" })).toBeInTheDocument();
    expect(within(article).getByText("SRD")).toBeInTheDocument();
    expect(within(article).getByText("Jovem")).toBeInTheDocument();
    expect(within(article).getByText("Médio")).toBeInTheDocument();
    expect(within(article).getByText("Macho")).toBeInTheDocument();
    expect(within(article).getByText("Alta")).toBeInTheDocument();
    expect(within(article).getByText(dogs[0].description)).toBeInTheDocument();
    expect(within(article).queryByText("Brincalhão")).toBeNull();

    const carousel = within(article).getByRole("region", { name: "Fotos de Bolinha" });
    expect(within(carousel).getAllByRole("img")).toHaveLength(4);
    expect(within(carousel).getByAltText(dogs[0].photos[0].alt)).toBeInTheDocument();

    const profileLink = within(article).getByRole("link", { name: "Conhecer Bolinha" });
    expect(profileLink).toHaveAttribute("href", "/caes/bolinha");
    expect(profileLink).toHaveTextContent("Conhecer");
  });

  it("renders a per-dog WhatsApp adopt link with icon and secure external attributes", () => {
    render(<DogGridItem dog={dogs[0]} />);

    const adoptLink = screen.getByRole("link", { name: "Adotar Bolinha" });
    expect(adoptLink).toHaveTextContent("Adotar");
    expect(adoptLink).toHaveAttribute("href", adoptionWhatsAppHref("Bolinha"));
    expect(adoptLink).toHaveAttribute("target", "_blank");
    expect(adoptLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(adoptLink.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(decodeURIComponent(adoptLink.getAttribute("href") ?? "")).toContain(
      "Olá! Quero adotar Bolinha da Patas Amigas.",
    );
  });

  it("encodes the dog name in the WhatsApp message", () => {
    render(<DogGridItem dog={dogs[11]} />);

    expect(screen.getByRole("link", { name: "Adotar Trovão" })).toHaveAttribute(
      "href",
      adoptionWhatsAppHref("Trovão"),
    );
    expect(
      decodeURIComponent(
        screen.getByRole("link", { name: "Adotar Trovão" }).getAttribute("href") ?? "",
      ),
    ).toContain("Olá! Quero adotar Trovão da Patas Amigas.");
  });

  it("toggles the favorite button label and pressed state through the store", () => {
    render(<DogGridItem dog={dogs[0]} />);

    const favoriteButton = screen.getByRole("button", { name: "Favoritar Bolinha" });
    expect(favoriteButton).toHaveAttribute("aria-pressed", "false");
    expect(favoriteButton.closest("a")).toBeNull();

    fireEvent.click(favoriteButton);

    const removeButton = screen.getByRole("button", { name: "Remover Bolinha dos favoritos" });
    expect(removeButton).toHaveAttribute("aria-pressed", "true");
    expect(useFavoritesStore.getState().favorites).toEqual(["1"]);
    expect(removeButton.querySelector("span > svg")).not.toBeNull();

    fireEvent.click(removeButton);

    expect(screen.getByRole("button", { name: "Favoritar Bolinha" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(useFavoritesStore.getState().favorites).toEqual([]);
  });

  it("keeps interactive actions outside links without nesting", () => {
    render(<DogGridItem dog={dogs[0]} />);

    const article = screen.getByRole("article");
    const profileLink = within(article).getByRole("link", { name: "Conhecer Bolinha" });
    const adoptLink = within(article).getByRole("link", { name: "Adotar Bolinha" });
    const favoriteButton = within(article).getByRole("button", { name: "Favoritar Bolinha" });

    expect(profileLink.contains(adoptLink)).toBe(false);
    expect(profileLink.contains(favoriteButton)).toBe(false);
    expect(favoriteButton.closest("a")).toBeNull();
    expect(article.querySelectorAll("a a")).toHaveLength(0);
    expect(article.querySelectorAll("a button")).toHaveLength(0);
    expect(article.querySelectorAll("button a")).toHaveLength(0);
  });
});
