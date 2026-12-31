import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import NotFound from "@/app/not-found/not-found";
import { usePathnameMock } from "@/test-utils/navigation-mock";

vi.mock("next/navigation", async () => await import("@/test-utils/navigation-mock"));
vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));

beforeEach(() => {
  usePathnameMock.mockReset();
  usePathnameMock.mockReturnValue("/nao-existe");
});

describe("root not-found route", () => {
  it("renders header, 404 content, location band and footer once", async () => {
    render(await NotFound());

    expect(screen.getAllByRole("banner")).toHaveLength(1);
    expect(screen.getAllByRole("main")).toHaveLength(1);
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: "Esta página saiu para passear" }),
    ).toBeInTheDocument();

    const main = screen.getByRole("main");
    expect(within(main).getByRole("link", { name: "Voltar ao início" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(within(main).getByRole("link", { name: "Ver cães para adoção" })).toHaveAttribute(
      "href",
      "/caes",
    );

    expect(screen.getByRole("heading", { level: 2, name: "Onde estamos" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Abrir no Google Maps (abre em nova aba)" }),
    ).toBeInTheDocument();
  });
});
