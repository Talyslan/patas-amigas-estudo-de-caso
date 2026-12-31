import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DogPagination } from "@/features/dogs/components/DogPagination/DogPagination";

describe("DogPagination component", () => {
  it("renders page one without pagina and page two with pagina and anchor", () => {
    render(<DogPagination params={{}} currentPage={1} totalPages={2} />);

    const nav = screen.getByRole("navigation", { name: "Paginação" });
    const pageOne = within(nav).getByRole("link", { name: "1" });
    const pageTwo = within(nav).getByRole("link", { name: "2" });
    expect(pageOne).toHaveAttribute("href", "/caes#caes-resultados");
    expect(pageOne).toHaveAttribute("aria-current", "page");
    expect(pageTwo).toHaveAttribute("href", "/caes?pagina=2#caes-resultados");
    expect(pageTwo).not.toHaveAttribute("aria-current");

    expect(within(nav).queryByRole("link", { name: "Anterior" })).toBeNull();
    expect(within(nav).getByText("Anterior")).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "Próxima" })).toHaveAttribute(
      "href",
      "/caes?pagina=2#caes-resultados",
    );
  });

  it("renders the previous link on the last page and omits pagina on page one", () => {
    render(<DogPagination params={{ pagina: 2 }} currentPage={2} totalPages={2} />);

    const nav = screen.getByRole("navigation", { name: "Paginação" });
    expect(within(nav).getByRole("link", { name: "1" })).toHaveAttribute(
      "href",
      "/caes#caes-resultados",
    );
    expect(within(nav).getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Anterior" })).toHaveAttribute(
      "href",
      "/caes#caes-resultados",
    );
    expect(within(nav).queryByRole("link", { name: "Próxima" })).toBeNull();
    expect(within(nav).getByText("Próxima")).toBeInTheDocument();
  });

  it("preserves filters and query params across page links", () => {
    render(
      <DogPagination
        params={{
          q: "lua",
          porte: "pequeno",
          energia: "media",
          sexo: "femea",
          favoritos: true,
          pagina: 2,
        }}
        currentPage={2}
        totalPages={3}
      />,
    );

    const nav = screen.getByRole("navigation", { name: "Paginação" });
    expect(within(nav).getByRole("link", { name: "1" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea&favoritos=1#caes-resultados",
    );
    expect(within(nav).getByRole("link", { name: "2" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea&favoritos=1&pagina=2#caes-resultados",
    );
    expect(within(nav).getByRole("link", { name: "3" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea&favoritos=1&pagina=3#caes-resultados",
    );
    expect(within(nav).getByRole("link", { name: "Anterior" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea&favoritos=1#caes-resultados",
    );
    expect(within(nav).getByRole("link", { name: "Próxima" })).toHaveAttribute(
      "href",
      "/caes?q=lua&porte=pequeno&energia=media&sexo=femea&favoritos=1&pagina=3#caes-resultados",
    );
  });

  it("marks only the current page with aria-current", () => {
    render(<DogPagination params={{}} currentPage={2} totalPages={3} />);

    const nav = screen.getByRole("navigation", { name: "Paginação" });
    expect(within(nav).getByRole("link", { name: "1" })).not.toHaveAttribute("aria-current");
    expect(within(nav).getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "3" })).not.toHaveAttribute("aria-current");
  });
});
