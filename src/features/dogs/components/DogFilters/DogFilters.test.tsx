import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DogFilters } from "@/features/dogs/components/DogFilters/DogFilters";

describe("DogFilters component", () => {
  it("renders the four filter groups with chips as links", () => {
    render(<DogFilters params={{}} />);

    expect(screen.getByRole("navigation", { name: "Filtrar por Tamanho" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por Energia" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por Sexo" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Filtrar por favoritos" })).toBeInTheDocument();
  });

  it("builds canonical hrefs with results anchor, preserving filters and resetting pagina", () => {
    render(
      <DogFilters
        params={{ q: "lua", porte: "pequeno", energia: "media", sexo: "macho", pagina: 2 }}
      />,
    );

    const sizeNav = screen.getByRole("navigation", { name: "Filtrar por Tamanho" });
    expect(within(sizeNav).getByRole("link", { name: "Pequeno" })).toHaveAttribute(
      "href",
      "/caes?q=lua&energia=media&sexo=macho#caes-resultados",
    );
    expect(within(sizeNav).getByRole("link", { name: "Médio" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=medio&energia=media&sexo=macho#caes-resultados",
    );
    expect(within(sizeNav).getByRole("link", { name: "Todos" })).toHaveAttribute(
      "href",
      "/caes?q=lua&energia=media&sexo=macho#caes-resultados",
    );

    const energyNav = screen.getByRole("navigation", { name: "Filtrar por Energia" });
    expect(within(energyNav).getByRole("link", { name: "Média" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&sexo=macho#caes-resultados",
    );
    expect(within(energyNav).getByRole("link", { name: "Baixa" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=baixa&sexo=macho#caes-resultados",
    );
    expect(within(energyNav).getByRole("link", { name: "Todas" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&sexo=macho#caes-resultados",
    );

    const genderNav = screen.getByRole("navigation", { name: "Filtrar por Sexo" });
    expect(within(genderNav).getByRole("link", { name: "Macho" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media#caes-resultados",
    );
    expect(within(genderNav).getByRole("link", { name: "Fêmea" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea#caes-resultados",
    );
  });

  it("marks active chips with aria-current and the all chip when a group has no value", () => {
    render(<DogFilters params={{ porte: "pequeno", energia: "media" }} />);

    const sizeNav = screen.getByRole("navigation", { name: "Filtrar por Tamanho" });
    expect(within(sizeNav).getByRole("link", { name: "Pequeno" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(within(sizeNav).getByRole("link", { name: "Médio" })).not.toHaveAttribute(
      "aria-current",
    );
    expect(within(sizeNav).getByRole("link", { name: "Todos" })).not.toHaveAttribute(
      "aria-current",
    );

    const energyNav = screen.getByRole("navigation", { name: "Filtrar por Energia" });
    expect(within(energyNav).getByRole("link", { name: "Média" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    const genderNav = screen.getByRole("navigation", { name: "Filtrar por Sexo" });
    expect(within(genderNav).getByRole("link", { name: "Todos" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(within(genderNav).getByRole("link", { name: "Macho" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("defaults all chips and links to filter params with the results anchor", () => {
    render(<DogFilters params={{}} />);

    const sizeNav = screen.getByRole("navigation", { name: "Filtrar por Tamanho" });
    expect(within(sizeNav).getByRole("link", { name: "Todos" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(within(sizeNav).getByRole("link", { name: "Todos" })).toHaveAttribute(
      "href",
      "/caes#caes-resultados",
    );
    expect(within(sizeNav).getByRole("link", { name: "Pequeno" })).toHaveAttribute(
      "href",
      "/caes?porte=pequeno#caes-resultados",
    );

    const genderNav = screen.getByRole("navigation", { name: "Filtrar por Sexo" });
    expect(within(genderNav).getByRole("link", { name: "Macho" })).toHaveAttribute(
      "href",
      "/caes?sexo=macho#caes-resultados",
    );
    expect(within(genderNav).getByRole("link", { name: "Fêmea" })).toHaveAttribute(
      "href",
      "/caes?sexo=femea#caes-resultados",
    );

    const favoritesNav = screen.getByRole("navigation", { name: "Filtrar por favoritos" });
    expect(within(favoritesNav).getByRole("link", { name: "Favoritos" })).toHaveAttribute(
      "href",
      "/caes?favoritos=1#caes-resultados",
    );
    expect(within(favoritesNav).getByRole("link", { name: "Favoritos" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("toggles favorites and preserves other filters while resetting pagina", () => {
    const { unmount } = render(
      <DogFilters params={{ q: "lua", porte: "pequeno", favoritos: true, pagina: 2 }} />,
    );

    const activeNav = screen.getByRole("navigation", { name: "Filtrar por favoritos" });
    const activeFavorites = within(activeNav).getByRole("link", { name: "Favoritos" });
    expect(activeFavorites).toHaveAttribute("aria-current", "true");
    expect(activeFavorites).toHaveAttribute("href", "/caes?q=lua&porte=pequeno#caes-resultados");

    unmount();

    render(<DogFilters params={{ q: "lua", porte: "pequeno", pagina: 2 }} />);

    const favoritesNav = screen.getByRole("navigation", { name: "Filtrar por favoritos" });
    expect(within(favoritesNav).getByRole("link", { name: "Favoritos" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&favoritos=1#caes-resultados",
    );
  });

  it.each([
    [{ q: "lua" }],
    [{ porte: "pequeno" as const }],
    [{ energia: "alta" as const }],
    [{ sexo: "femea" as const }],
    [{ favoritos: true }],
  ])("shows Limpar filtros at the end for %o", (params) => {
    render(<DogFilters params={params} />);

    const clearLink = screen.getByRole("link", { name: "Limpar filtros" });
    expect(clearLink).toHaveAttribute("href", "/caes");
    const navs = screen.getAllByRole("navigation");
    const lastNav = navs[navs.length - 1];
    expect(
      lastNav.compareDocumentPosition(clearLink) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("hides Limpar filtros when there is no active filter or only pagina is set", () => {
    const { unmount } = render(<DogFilters params={{}} />);

    expect(screen.queryByRole("link", { name: "Limpar filtros" })).toBeNull();

    unmount();

    render(<DogFilters params={{ pagina: 2 }} />);

    expect(screen.queryByRole("link", { name: "Limpar filtros" })).toBeNull();
  });
});
