import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogSearchForm } from "@/features/dogs/components/DogSearchForm/DogSearchForm";
import { pushMock } from "@/test-utils/navigation-mock";

vi.mock("next/navigation", async () => await import("@/test-utils/navigation-mock"));

beforeEach(() => {
  pushMock.mockClear();
});

describe("DogSearchForm component", () => {
  it("renders an accessible search field and submit button", () => {
    render(<DogSearchForm params={{}} />);

    const form = screen.getByRole("search", { name: "Buscar cães" });
    expect(form).toBeInTheDocument();
    const input = screen.getByRole("searchbox", { name: "Buscar cães" });
    expect(input).toHaveAttribute("type", "search");
    expect(input).toHaveAttribute("name", "q");
    expect(input).toHaveAttribute("placeholder", "Nome ou raça");
    expect(screen.getByRole("button", { name: "Buscar" })).toHaveAttribute("type", "submit");
    expect(screen.queryByRole("link", { name: "Limpar busca" })).toBeNull();
  });

  it("submits a trimmed query with the results anchor", () => {
    render(<DogSearchForm params={{}} />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Buscar cães" }), {
      target: { value: "  luna  " },
    });
    fireEvent.submit(screen.getByRole("search", { name: "Buscar cães" }));

    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock).toHaveBeenCalledWith("/caes?q=luna#caes-resultados");
  });

  it("removes the query on an empty submit and resets pagina", () => {
    render(<DogSearchForm params={{ q: "luna", porte: "pequeno", pagina: 2 }} />);

    fireEvent.change(screen.getByRole("searchbox", { name: "Buscar cães" }), {
      target: { value: "   " },
    });
    fireEvent.submit(screen.getByRole("search", { name: "Buscar cães" }));

    expect(pushMock).toHaveBeenCalledWith("/caes?porte=pequeno#caes-resultados");
  });

  it("preserves active filters as hidden fields and resets pagina on submit", () => {
    render(
      <DogSearchForm
        params={{
          porte: "pequeno",
          energia: "media",
          sexo: "femea",
          favoritos: true,
          pagina: 3,
        }}
      />,
    );

    fireEvent.change(screen.getByRole("searchbox", { name: "Buscar cães" }), {
      target: { value: "nina" },
    });
    fireEvent.submit(screen.getByRole("search", { name: "Buscar cães" }));

    expect(pushMock).toHaveBeenCalledWith(
      "/caes?q=nina&porte=pequeno&energia=media&sexo=femea&favoritos=1#caes-resultados",
    );
  });

  it("shows Limpar busca only with an active query and preserves filters", () => {
    const { unmount } = render(
      <DogSearchForm params={{ q: "luna", porte: "pequeno", pagina: 2 }} />,
    );

    const clearLink = screen.getByRole("link", { name: "Limpar busca" });
    expect(clearLink).toHaveAttribute("href", "/caes?porte=pequeno#caes-resultados");

    unmount();

    render(<DogSearchForm params={{ porte: "pequeno" }} />);

    expect(screen.queryByRole("link", { name: "Limpar busca" })).toBeNull();
  });
});
