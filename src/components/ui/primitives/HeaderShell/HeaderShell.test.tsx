import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeaderShell } from "@/components/ui/primitives/HeaderShell/HeaderShell";

describe("HeaderShell primitive", () => {
  it("renders a sticky banner with its content", () => {
    render(
      <HeaderShell>
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("top-0");
    expect(header).toHaveClass("h-[4.5rem]");
    expect(within(header).getByText("Barra")).toBeInTheDocument();
  });

  it("uses the solid surface by default", () => {
    render(
      <HeaderShell>
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-cream/95");
    expect(header).toHaveClass("border-ink-100");
    expect(header).toHaveClass("backdrop-blur-sm");
    expect(header).toHaveClass("transition");
    expect(header).toHaveClass("duration-300");
    expect(header).toHaveClass("ease-out");
    expect(header).toHaveClass("motion-reduce:transition-none");
  });

  it("uses the transparent surface when requested while keeping layout and transition", () => {
    render(
      <HeaderShell surface="transparent">
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-transparent");
    expect(header).toHaveClass("border-transparent");
    expect(header).toHaveClass("backdrop-blur-none");
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("top-0");
    expect(header).toHaveClass("h-[4.5rem]");
    expect(header).toHaveClass("transition");
    expect(header).toHaveClass("duration-300");
    expect(header).toHaveClass("ease-out");
    expect(header).toHaveClass("motion-reduce:transition-none");
    expect(header).not.toHaveClass("bg-cream/95");
    expect(header).not.toHaveClass("border-ink-100");
  });

  it("renders the panel slot below the bar when provided", () => {
    const { container } = render(
      <HeaderShell panel={<p>Painel mobile</p>}>
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    const panel = within(header).getByText("Painel mobile");
    expect(panel).toBeInTheDocument();
    expect(panel.parentElement).toHaveClass("absolute");
    expect(panel.parentElement).toHaveClass("top-full");
    expect(panel.parentElement).toHaveClass("z-40");
    expect(header.children).toHaveLength(2);
    expect(container.firstElementChild).toBe(header);
  });

  it("renders the panel slot in the transparent variant", () => {
    render(
      <HeaderShell surface="transparent" panel={<p>Painel mobile</p>}>
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    const panel = within(header).getByText("Painel mobile");
    expect(panel).toBeInTheDocument();
    expect(panel.parentElement).toHaveClass("absolute");
    expect(panel.parentElement).toHaveClass("top-full");
    expect(header.children).toHaveLength(2);
  });

  it("collapses the panel slot when panel is not provided", () => {
    render(
      <HeaderShell>
        <p>Barra</p>
      </HeaderShell>,
    );

    const header = screen.getByRole("banner");
    expect(header.children).toHaveLength(1);
  });
});
