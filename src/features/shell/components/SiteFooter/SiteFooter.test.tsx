import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";

const renderFooter = () => render(<SiteFooter />);

describe("SiteFooter component", () => {
  it("renders a single compact contentinfo with statement, brand and closing copy", () => {
    const { container } = renderFooter();

    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("heading", {
        level: 2,
        name: "Cada adoção transforma duas vidas.",
      }),
    ).toBeInTheDocument();
    expect(
      within(footer).getByText("Patas Amigas — todo cão merece um lar cheio de amor."),
    ).toBeInTheDocument();
    expect(within(footer).getByRole("link", { name: "Patas Amigas" })).toHaveAttribute("href", "/");
    expect(within(footer).getByText("Feito com")).toBeInTheDocument();
    expect(within(footer).getByText("para quem adota")).toBeInTheDocument();
    expect(within(footer).getByText("© 2026 Patas Amigas")).toBeInTheDocument();
    expect(
      within(footer).getByText(
        "Projeto de estudo — não é real. Estudo de caso inspirado em https://www.patasamigas.org.br/.",
      ),
    ).toBeInTheDocument();
    expect(container.querySelectorAll("section")).toHaveLength(1);
    expect(within(footer).queryByRole("button")).toBeNull();
  });

  it("renders no dog images and no CTA band links", () => {
    const { container } = renderFooter();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).queryByRole("img")).toBeNull();
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(within(footer).queryByRole("link", { name: "Ver cães" })).toBeNull();
    const adoptLinks = within(footer).getAllByRole("link", { name: "Como adotar" });
    expect(adoptLinks).toHaveLength(1);
    expect(adoptLinks[0]).toHaveAttribute("href", "/adocao");
    const exploreNav = within(footer).getByRole("navigation", {
      name: "Navegação do rodapé — Explorar",
    });
    expect(exploreNav.contains(adoptLinks[0])).toBe(true);
  });

  it("renders exactly five footer columns", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    const headings = within(footer)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual(["Explorar", "Contato", "Redes sociais", "Horários", "Compromisso"]);
    expect(within(footer).queryByText(/localização/i)).toBeNull();
  });

  it("renders the Explorar navigation with the four site routes", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    const nav = within(footer).getByRole("navigation", {
      name: "Navegação do rodapé — Explorar",
    });
    const routes = within(nav)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);

    expect(routes).toEqual([
      ["Início", "/"],
      ["Cães", "/caes"],
      ["A ONG", "/ong"],
      ["Como adotar", "/adocao"],
    ]);
  });

  it("renders contact links as mailto and tel", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByRole("link", { name: "contato@patasamigas.example" })).toHaveAttribute(
      "href",
      "mailto:contato@patasamigas.example",
    );
    expect(within(footer).getByRole("link", { name: "(00) 00000-0000" })).toHaveAttribute(
      "href",
      "tel:+550000000000",
    );
  });

  it("renders social links as external anchors with handle labels", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    const socialNav = within(footer).getByRole("navigation", {
      name: "Redes sociais da Patas Amigas",
    });
    const links = within(socialNav).getAllByRole("link");
    const targets = links.map((link) => [link.textContent, link.getAttribute("href")]);

    expect(targets).toEqual([
      ["Instagram@patasamigas", "https://www.instagram.com/patasamigas"],
      ["Facebook/patasamigas", "https://www.facebook.com/patasamigas"],
      ["YouTube@patasamigas", "https://www.youtube.com/@patasamigas"],
    ]);

    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  it("renders hours and the responsibility commitment card", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Visitas com agendamento")).toBeInTheDocument();
    expect(within(footer).getByText("Adoção responsável")).toBeInTheDocument();
    expect(within(footer).getByText("Castração, vacinação e acompanhamento")).toBeInTheDocument();
  });

  it("renders a single credit byline that links to the creator site in a new tab", () => {
    renderFooter();

    const footer = screen.getByRole("contentinfo");
    const creditLinks = within(footer).getAllByRole("link", {
      name: "Talyslan Canabarro (abre em nova aba)",
    });

    expect(creditLinks).toHaveLength(1);
    expect(creditLinks[0]).toHaveAttribute("href", "https://www.talyslan.com.br");
    expect(creditLinks[0]).toHaveAttribute("target", "_blank");
    expect(creditLinks[0]).toHaveAttribute("rel", "noopener noreferrer");
    expect(within(footer).getByText("Criado por")).toBeInTheDocument();
    expect(within(footer).queryByRole("link", { name: "Ver créditos de imagem" })).toBeNull();
  });
});
