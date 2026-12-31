import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "@/features/shell/components/SiteFooter/SiteFooter";
import { siteService } from "@/services";

const renderFooter = async () => render(<SiteFooter chrome={await siteService.getChrome()} />);

describe("SiteFooter component", () => {
  it("renders a single compact contentinfo with statement, brand and closing copy", async () => {
    const { container } = await renderFooter();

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

  it("renders no dog images and no CTA band links", async () => {
    const { container } = await renderFooter();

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

  it("renders exactly five footer columns", async () => {
    await renderFooter();

    const footer = screen.getByRole("contentinfo");
    const headings = within(footer)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);

    expect(headings).toEqual(["Explorar", "Contato", "Redes sociais", "Horários", "Compromisso"]);
    expect(within(footer).queryByText(/localização/i)).toBeNull();
  });

  it("renders the Explorar navigation with the four site routes", async () => {
    await renderFooter();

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

  it("renders contact links and hours without address or location column", async () => {
    await renderFooter();

    const footer = screen.getByRole("contentinfo");
    expect(
      within(footer).getByRole("link", { name: "contato@patasamigas.example" }),
    ).toHaveAttribute("href", "mailto:contato@patasamigas.example");
    expect(within(footer).getByRole("link", { name: "(00) 00000-0000" })).toHaveAttribute(
      "href",
      "tel:+550000000000",
    );
    expect(within(footer).getByText("Visitas com agendamento").closest("a")).toBeNull();
    expect(within(footer).queryByText("Rua dos Bichos, 123 — São Paulo, SP")).toBeNull();
    expect(within(footer).queryByText("Horários e localização")).toBeNull();
  });

  it("renders external social links with handles, new-tab note and secure attributes", async () => {
    await renderFooter();

    const footer = screen.getByRole("contentinfo");
    const nav = within(footer).getByRole("navigation", {
      name: "Redes sociais da Patas Amigas",
    });
    const socialLinks = within(nav).getAllByRole("link");

    expect(socialLinks).toHaveLength(3);
    socialLinks.forEach((link) => {
      expect(link.getAttribute("href") ?? "").toMatch(/^https:\/\//);
      expect(link).toHaveAttribute("target", "_blank");
      const rel = link.getAttribute("rel") ?? "";
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    });

    expect(
      within(nav).getByRole("link", { name: "Instagram (@patasamigas) (abre em nova aba)" }),
    ).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "Facebook (/patasamigas) (abre em nova aba)" }),
    ).toBeInTheDocument();
    expect(
      within(nav).getByRole("link", { name: "YouTube (@patasamigas) (abre em nova aba)" }),
    ).toBeInTheDocument();
  });

  it("renders the commitment bare badge with icon and description", async () => {
    await renderFooter();

    const footer = screen.getByRole("contentinfo");
    const badge = within(footer).getByText("Adoção responsável");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass("bg-transparent");
    expect(badge).toHaveClass("p-0");
    expect(badge.querySelector("svg")).not.toBeNull();
    expect(badge.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(within(footer).getByText("Castração, vacinação e acompanhamento")).toBeInTheDocument();
  });

  it("renders the compact credit linking Talyslan Canabarro site", async () => {
    await renderFooter();

    const footer = screen.getByRole("contentinfo");
    expect(within(footer).getByText("Criado por")).toBeInTheDocument();

    const credit = within(footer).getByRole("link", {
      name: "Talyslan Canabarro (abre em nova aba)",
    });
    expect(credit).toHaveAttribute("href", "https://www.talyslan.com.br");
    expect(credit).toHaveAttribute("target", "_blank");
    expect(credit).toHaveAttribute("rel", "noopener noreferrer");
    expect(credit).toHaveClass("underline");
    expect(credit).toHaveTextContent("Talyslan Canabarro");
  });
});
