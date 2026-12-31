import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogResults } from "@/features/dogs/components/DogResults/DogResults";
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

describe("DogResults component", () => {
  it("renders all twelve dogs on one page with plural count and accessible status", () => {
    render(<DogResults dogs={dogs} params={{}} />);

    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status).toHaveTextContent("12 cães encontrados");
    expect(status).not.toHaveTextContent("favorito");
    expect(screen.getAllByRole("article")).toHaveLength(12);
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
  });

  it("clamps out-of-range pages and still shows all results", () => {
    render(<DogResults dogs={dogs} params={{ pagina: 9 }} />);

    expect(screen.getByRole("status")).toHaveTextContent("12 cães encontrados");
    expect(screen.getAllByRole("article")).toHaveLength(12);
    expect(
      within(screen.getByRole("navigation", { name: "Paginação" })).getByRole("link", {
        name: "1",
      }),
    ).toHaveAttribute("aria-current", "page");
  });

  it("pluralizes singular, plural and zero counts", () => {
    const first = render(<DogResults dogs={dogs} params={{ q: "pastor" }} />);

    expect(screen.getByRole("status")).toHaveTextContent("1 cão encontrado");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 3, name: "Rex" })).toBeInTheDocument();

    first.unmount();

    const second = render(
      <DogResults dogs={dogs} params={{ porte: "pequeno", energia: "media" }} />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("2 cães encontrados");
    expect(
      screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent),
    ).toEqual(["Tofu", "Bento"]);

    second.unmount();

    render(
      <DogResults dogs={dogs} params={{ porte: "grande", energia: "baixa", sexo: "femea" }} />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("0 cães encontrados");
  });

  it("appends singular and plural saved favorites to the status", () => {
    useFavoritesStore.setState({ favorites: ["1"] });
    const { unmount } = render(<DogResults dogs={dogs} params={{}} />);

    expect(screen.getByRole("status")).toHaveTextContent("12 cães encontrados · 1 favorito salvo");

    unmount();
    useFavoritesStore.setState({ favorites: ["1", "2"] });
    render(<DogResults dogs={dogs} params={{}} />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "12 cães encontrados · 2 favoritos salvos",
    );
  });

  it("filters to saved favorites and renders actions per dog", () => {
    useFavoritesStore.setState({ favorites: ["1", "7"] });
    render(<DogResults dogs={dogs} params={{ favoritos: true }} />);

    expect(screen.getByRole("status")).toHaveTextContent("2 cães encontrados · 2 favoritos salvos");

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(2);
    const first = within(articles[0]);
    expect(first.getByRole("heading", { level: 3, name: "Bolinha" })).toBeInTheDocument();
    expect(first.getByRole("link", { name: "Conhecer Bolinha" })).toHaveAttribute(
      "href",
      "/caes/bolinha",
    );
    expect(first.getByRole("link", { name: "Adotar Bolinha" })).toHaveAttribute(
      "href",
      adoptionWhatsAppHref("Bolinha"),
    );
    expect(
      first.getByRole("button", { name: "Remover Bolinha dos favoritos" }),
    ).toBeInTheDocument();
  });

  it("shows the favorites empty state when favoritos is active without saved favorites", () => {
    render(<DogResults dogs={dogs} params={{ favoritos: true }} />);

    expect(screen.getByRole("status")).toHaveTextContent("0 cães encontrados");
    expect(
      screen.getByRole("heading", { level: 3, name: "Nenhum cão encontrado" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Salve seus favoritos tocando no coração ou ajuste os filtros para ver mais cães.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos os cães" })).toHaveAttribute(
      "href",
      "/caes",
    );
    expect(screen.queryByRole("article")).toBeNull();
    expect(screen.queryByRole("navigation", { name: "Paginação" })).toBeNull();
  });

  it("shows the generic empty state when filters exclude every dog", () => {
    render(
      <DogResults dogs={dogs} params={{ porte: "grande", energia: "baixa", sexo: "femea" }} />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("0 cães encontrados");
    expect(
      screen.getByRole("heading", { level: 3, name: "Nenhum cão encontrado" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Ajuste os filtros para ver outros cães disponíveis para adoção."),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos os cães" })).toHaveAttribute(
      "href",
      "/caes",
    );
    expect(screen.queryByRole("article")).toBeNull();
  });
});
