import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogDetailPage } from "@/features/dogs/components/DogDetailPage/DogDetailPage";
import { dogDetailCopy, dogs, getDogBySlug } from "@/features/dogs/data/dogs/dogs";
import { adoptionWhatsAppHref } from "@/lib/whatsapp/whatsapp";
import { resetSwiperInstances } from "@/test-utils/swiper-mock";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

beforeEach(() => {
  resetSwiperInstances();
});

const renderDetail = (slug: string) => {
  const dog = getDogBySlug(slug);
  if (!dog) {
    throw new Error(`Unknown dog slug: ${slug}`);
  }
  const related = dogs.filter((candidate) => candidate.slug !== dog.slug);
  render(<DogDetailPage dog={dog} related={related} copy={dogDetailCopy} />);
  return { dog, related };
};

describe("DogDetailPage component", () => {
  it("renders Bolinha details with gallery, facts, dividers, actions and eleven related dogs", () => {
    const { dog, related } = renderDetail("bolinha");

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    const heading = screen.getByRole("heading", { level: 1, name: "Bolinha" });
    expect(heading).toBeInTheDocument();
    const details = heading.parentElement?.parentElement as HTMLElement;
    expect(within(details).getByText("SRD")).toBeInTheDocument();
    expect(within(details).getByText(/Idade: 2 anos/i)).toBeInTheDocument();
    expect(within(details).getByText(/Tamanho médio/i)).toBeInTheDocument();
    expect(within(details).getByText(/Sexo masculino/i)).toBeInTheDocument();
    expect(within(details).getByText(/Energia alta/i)).toBeInTheDocument();
    ["Brincalhão", "Sociável", "Vacinado"].forEach((trait) => {
      expect(within(details).getByText(trait)).toBeInTheDocument();
    });
    expect(within(details).getByText(dog.description)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Todos os cães" })).toHaveAttribute("href", "/caes");

    const gallery = screen.getByRole("region", { name: "Fotos de Bolinha" });
    expect(within(gallery).getAllByRole("img")).toHaveLength(4);
    dog.photos.forEach((photo) => {
      expect(within(gallery).getByAltText(photo.alt)).toBeInTheDocument();
    });
    expect(within(gallery).getByText("1 / 4")).toBeInTheDocument();
    expect(
      within(gallery).getByRole("button", { name: "Anterior — Fotos de Bolinha" }),
    ).toBeDisabled();
    expect(
      within(gallery).getByRole("button", { name: "Próximo — Fotos de Bolinha" }),
    ).toBeEnabled();

    const dividers = document.querySelectorAll("hr");
    expect(dividers).toHaveLength(2);
    dividers.forEach((divider) => {
      expect(divider).toHaveAttribute("aria-hidden", "true");
    });

    const adoptLink = screen.getByRole("link", { name: "Quero adotar" });
    expect(adoptLink).toHaveAttribute("href", adoptionWhatsAppHref("Bolinha"));
    expect(adoptLink).toHaveAttribute("target", "_blank");
    expect(adoptLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(adoptLink.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("link", { name: "Como funciona a adoção" })).toHaveAttribute(
      "href",
      "/adocao",
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Outros cães para conhecer" }),
    ).toBeInTheDocument();
    const relatedRegion = screen.getByRole("region", { name: "Outros cães para conhecer" });
    const relatedArticles = within(relatedRegion).getAllByRole("article");
    expect(relatedArticles).toHaveLength(11);
    expect(
      within(relatedRegion)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(related.map((candidate) => candidate.name));
    expect(within(relatedRegion).queryByRole("heading", { level: 3, name: "Bolinha" })).toBeNull();
    expect(within(relatedRegion).queryByText(related[0].description)).toBeNull();
    expect(within(relatedRegion).queryByRole("link", { name: "Quero adotar" })).toBeNull();
    expect(within(relatedRegion).queryByRole("region")).toBeNull();

    const relatedLinks = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href") ?? "")
      .filter((href) => /^\/caes\/[a-z]+$/.test(href));
    expect(relatedLinks).toEqual(related.map((candidate) => `/caes/${candidate.slug}`));
    expect(relatedLinks).not.toContain("/caes/bolinha");
  });

  it("uses singular age and correct facts for Tofu", () => {
    const { dog } = renderDetail("tofu");

    const heading = screen.getByRole("heading", { level: 1, name: "Tofu" });
    expect(heading).toBeInTheDocument();
    const details = heading.parentElement?.parentElement as HTMLElement;
    expect(within(details).getByText(/Idade: 1 ano/i)).toBeInTheDocument();
    expect(within(details).getByText(/Tamanho pequeno/i)).toBeInTheDocument();
    expect(within(details).getByText(/Sexo masculino/i)).toBeInTheDocument();
    expect(within(details).getByText(/Energia média/i)).toBeInTheDocument();
    ["Curioso", "Carinhoso", "Vacinado"].forEach((trait) => {
      expect(within(details).getByText(trait)).toBeInTheDocument();
    });
    expect(within(details).getByText(dog.description)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Quero adotar" })).toHaveAttribute(
      "href",
      adoptionWhatsAppHref("Tofu"),
    );
  });

  it("does not render a dialog or legacy adopt query links", () => {
    renderDetail("bolinha");

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.querySelector("dialog")).toBeNull();
    screen.getAllByRole("link").forEach((link) => {
      expect(link.getAttribute("href") ?? "").not.toContain("adotar=");
    });
  });
});
