import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { dogs } from "@/features/dogs/data/dogs/dogs";
import { HomePage } from "@/features/home/components/HomePage/HomePage";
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

const renderHome = async () => render(await HomePage());

describe("HomePage component", () => {
  it("renders a single h1, a single bare hero badge without the old ONG label and section anchors in order", async () => {
    const { container } = await renderHome();

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Um novo melhor amigo está esperando por você",
      }),
    ).toBeInTheDocument();

    const badges = screen.getAllByText("Adoção responsável");
    expect(badges).toHaveLength(1);
    expect(badges[0]).toHaveClass("bg-transparent");
    expect(badges[0]).toHaveClass("p-0");
    expect(badges[0].querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByText(/ONG Patas Amigas/i)).toBeNull();

    const sectionIds = Array.from(container.querySelectorAll("section[id]")).map(
      (section) => section.id,
    );
    expect(sectionIds).toEqual(["caes", "ong", "adocao"]);
  });

  it("links every home CTA to its route and WhatsApp", async () => {
    await renderHome();

    expect(screen.getByRole("link", { name: "Ver cães para adoção" })).toHaveAttribute(
      "href",
      "/caes",
    );
    expect(screen.getByRole("link", { name: "Ver todos os cães" })).toHaveAttribute(
      "href",
      "/caes",
    );

    const whatsappCta = screen.getByRole("link", { name: "Quero adotar um cão" });
    expect(whatsappCta).toHaveAttribute("href", adoptionWhatsAppHref());
    expect(whatsappCta).toHaveAttribute("target", "_blank");
    expect(whatsappCta).toHaveAttribute("rel", "noopener noreferrer");
    expect(whatsappCta.querySelector("svg")).toHaveAttribute("aria-hidden", "true");

    const ngoLinks = screen.getAllByRole("link", { name: "Conhecer a ONG" });
    expect(ngoLinks).toHaveLength(2);
    ngoLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/ong");
    });

    const adoptionLinks = screen.getAllByRole("link", { name: "Como adotar" });
    expect(adoptionLinks).toHaveLength(2);
    adoptionLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/adocao");
    });
  });

  it("renders the four NGO stats with final values and labels", async () => {
    await renderHome();

    ["+45", "+320", "12", "80+"].forEach((value) => {
      expect(screen.getByText(value)).toBeInTheDocument();
    });
    [
      "cães acolhidos e cuidados",
      "adoções responsáveis realizadas",
      "anos protegendo animais",
      "voluntários apaixonados",
    ].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("renders all twelve gallery cards linked to their profiles", async () => {
    await renderHome();

    expect(screen.getAllByRole("article")).toHaveLength(12);
    const profileLinks = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href") ?? "")
      .filter((href) => /^\/caes\/[a-z]+$/.test(href));
    expect(profileLinks).toEqual(dogs.map((dog) => `/caes/${dog.slug}`));

    dogs.forEach((dog) => {
      expect(screen.getByRole("heading", { level: 3, name: dog.name })).toBeInTheDocument();
    });

    const gallerySection = document.querySelector("section#caes") as HTMLElement;
    expect(within(gallerySection).getAllByRole("article")).toHaveLength(12);
    expect(
      within(gallerySection).getByRole("region", { name: "Conheça nossos cães" }),
    ).toBeInTheDocument();
  });

  it("renders the statement band and the final CTA copy", async () => {
    await renderHome();

    expect(
      screen.getByRole("heading", { level: 2, name: "Cada adoção transforma duas vidas." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Pronto para dar um lar a um novo amigo?",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Visite nossa galeria, escolha com o coração e fale com a equipe da Patas Amigas. A adoção responsável muda vidas todos os dias.",
      ),
    ).toBeInTheDocument();
  });
});
