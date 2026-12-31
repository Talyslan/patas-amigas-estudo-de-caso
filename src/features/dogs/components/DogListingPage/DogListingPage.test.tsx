import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogListingPage } from "@/features/dogs/components/DogListingPage/DogListingPage";
import { dogListingBanner, dogListingCopy, dogs } from "@/features/dogs/data/dogs/dogs";
import { resetSwiperInstances } from "@/test-utils/swiper-mock";
import { resetFavoritesStore } from "@/test-utils/favorites";
import { pushMock, replaceMock } from "@/test-utils/navigation-mock";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("next/navigation", async () => await import("@/test-utils/navigation-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

beforeEach(() => {
  resetFavoritesStore();
  resetSwiperInstances();
  pushMock.mockClear();
  replaceMock.mockClear();
});

const listingData = { dogs, copy: dogListingCopy, banner: dogListingBanner };

describe("DogListingPage component", () => {
  it("renders the listing banner, search, filters, heading and all results", () => {
    const { container } = render(<DogListingPage params={{}} data={listingData} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Conheça nossos cães" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Galeria de adoção")).toBeInTheDocument();
    expect(
      screen.getByAltText("Passeadores de cães aproveitando um passeio ensolarado ao ar livre."),
    ).toBeInTheDocument();

    expect(container.querySelector("section#caes-resultados")).not.toBeNull();
    expect(screen.getByRole("search", { name: "Buscar cães" })).toBeInTheDocument();
    expect(screen.getByRole("searchbox", { name: "Buscar cães" })).toHaveAttribute(
      "type",
      "search",
    );
    expect(screen.getByRole("navigation", { name: "Filtrar por Tamanho" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por Energia" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por Sexo" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por favoritos" })).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { level: 2, name: "Cães disponíveis para adoção" }),
    ).toHaveClass("sr-only");
    expect(screen.getByRole("status")).toHaveTextContent("12 cães encontrados");

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(12);
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual([
      "Bolinha",
      "Luna",
      "Tofu",
      "Mel",
      "Rex",
      "Nina",
      "Bento",
      "Cacau",
      "Duque",
      "Frida",
      "Pipoca",
      "Trovão",
    ]);
    const pagination = screen.getByRole("navigation", { name: "Paginação" });
    expect(within(pagination).getByRole("link", { name: "1" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(pagination).queryByRole("link", { name: "2" })).toBeNull();
  });

  it("ignores out-of-range pages and still renders all results", () => {
    render(<DogListingPage params={{ pagina: 2 }} data={listingData} />);

    expect(screen.getByRole("status")).toHaveTextContent("12 cães encontrados");
    expect(screen.getAllByRole("article")).toHaveLength(12);
    expect(
      within(screen.getByRole("navigation", { name: "Paginação" })).getByRole("link", {
        name: "1",
      }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("reflects the search query, clears search and preserves q in filters", () => {
    render(<DogListingPage params={{ q: "luna", pagina: 2 }} data={listingData} />);

    expect(screen.getByRole("searchbox", { name: "Buscar cães" })).toHaveValue("luna");
    expect(screen.getByRole("status")).toHaveTextContent("1 cão encontrado");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: "Luna" })).toBeInTheDocument();
    expect(
      within(screen.getByRole("navigation", { name: "Paginação" })).getByRole("link", {
        name: "1",
      }),
    ).toHaveAttribute("aria-current", "page");

    expect(screen.getByRole("link", { name: "Limpar busca" })).toHaveAttribute(
      "href",
      "/caes#caes-resultados",
    );
    const sizeNav = screen.getByRole("navigation", { name: "Filtrar por Tamanho" });
    expect(within(sizeNav).getByRole("link", { name: "Pequeno" })).toHaveAttribute(
      "href",
      "/caes?q=luna&porte=pequeno#caes-resultados",
    );
  });

  it("renders filtered results without a dialog or legacy adopt query links", () => {
    const { container } = render(
      <DogListingPage params={{ porte: "pequeno" }} data={listingData} />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("4 cães encontrados");
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(container.querySelector("dialog")).toBeNull();
    expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    links.forEach((link) => {
      expect(link.getAttribute("href") ?? "").not.toContain("adotar=");
    });
    const adoptLinks = screen.getAllByRole("link", { name: /^Adotar / });
    expect(adoptLinks).toHaveLength(4);
    adoptLinks.forEach((link) => {
      expect(link.getAttribute("href") ?? "").toMatch(/^https:\/\/wa\.me\/550000000000\?text=/);
    });
  });
});
