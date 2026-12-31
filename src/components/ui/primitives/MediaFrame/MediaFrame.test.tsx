import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MediaFrame } from "@/components/ui/primitives/MediaFrame/MediaFrame";

const image = {
  src: "/images/editorial/hero-home.webp",
  alt: "Cão correndo no campo",
  width: 2000,
  height: 1400,
};

describe("MediaFrame primitive", () => {
  it("keeps frame layout by default with fixed ratio and overlay children", () => {
    const { container } = render(
      <MediaFrame image={image} ratio="portrait">
        <p>Conteúdo sobreposto</p>
      </MediaFrame>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("aspect-[4/5]");
    expect(root).toHaveClass("overflow-hidden");
    expect(screen.getByText("Conteúdo sobreposto")).toBeInTheDocument();
    const rendered = screen.getByRole("img", { name: "Cão correndo no campo" });
    expect(rendered).toHaveAttribute("width", "2000");
    expect(rendered).toHaveAttribute("height", "1400");
  });

  it("renders backdrop layout with fill image, min height and in-flow content", () => {
    const { container } = render(
      <MediaFrame
        image={image}
        layout="backdrop"
        minHeight="hero"
        padding="lg"
        align="center"
        overlay="strong"
        fullBleed
      >
        <p>Conteúdo do hero</p>
      </MediaFrame>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("min-h-[calc(100svh-4.5rem)]");
    expect(root).toHaveClass("w-screen");
    expect(root).not.toHaveClass("aspect-[4/5]");
    expect(root).not.toHaveClass("overflow-hidden");

    const rendered = screen.getByRole("img", { name: "Cão correndo no campo" });
    expect(rendered).not.toHaveAttribute("width");
    expect(rendered).not.toHaveAttribute("height");
    expect(rendered).toHaveClass("object-cover");

    const content = screen.getByText("Conteúdo do hero").closest("div");
    expect(content).toHaveClass("relative");
    expect(content).toHaveClass("justify-center");
    expect(content).toHaveClass("p-8");
    expect(content).not.toHaveClass("absolute");
  });

  it("renders a softened scrim plus gradient for strong overlays", () => {
    const { container } = render(
      <MediaFrame image={image} layout="backdrop" overlay="strong">
        <p>Scrim</p>
      </MediaFrame>,
    );

    const overlay = container.querySelector('[aria-hidden="true"]');
    expect(overlay).not.toBeNull();
    expect(overlay).toHaveClass("pointer-events-none");
    const layers = Array.from(overlay?.children ?? []);
    expect(layers.some((layer) => layer.classList.contains("bg-ink-950/15"))).toBe(true);
    expect(
      layers.some(
        (layer) =>
          layer.classList.contains("from-ink-950/70") &&
          layer.classList.contains("via-ink-950/30") &&
          layer.classList.contains("to-transparent"),
      ),
    ).toBe(true);
  });

  it("adds a top-to-bottom scrim above the chosen overlay when topScrim is set", () => {
    const { container } = render(
      <MediaFrame image={image} layout="backdrop" overlay="strong" topScrim>
        <p>Header sobre hero</p>
      </MediaFrame>,
    );

    const overlay = container.querySelector('[aria-hidden="true"]');
    const layers = Array.from(overlay?.children ?? []);
    expect(layers.some((layer) => layer.className.includes("to_bottom"))).toBe(true);
    expect(layers.some((layer) => layer.className.includes("rgb(23_17_15/0.6)"))).toBe(true);
  });

  it("renders a bottom-only soft overlay for cards and dog photos by default", () => {
    const { container } = render(
      <MediaFrame image={image}>
        <p>Soft</p>
      </MediaFrame>,
    );

    const overlay = container.querySelector('[aria-hidden="true"]');
    expect(overlay).not.toBeNull();
    const layers = Array.from(overlay?.children ?? []);
    expect(
      layers.some(
        (layer) =>
          layer.classList.contains("from-ink-950/40") &&
          layer.classList.contains("via-ink-950/15") &&
          layer.classList.contains("to-transparent"),
      ),
    ).toBe(true);
  });

  it("renders a gradual card overlay that stays dark where content sits", () => {
    const { container } = render(
      <MediaFrame image={image} overlay="card">
        <p>Card</p>
      </MediaFrame>,
    );

    const overlay = container.querySelector('[aria-hidden="true"]');
    expect(overlay).not.toBeNull();
    const layers = Array.from(overlay?.children ?? []);
    expect(layers.some((layer) => layer.className.includes("linear-gradient"))).toBe(true);
    expect(layers.some((layer) => layer.className.includes("#17110f99"))).toBe(true);
    expect(layers.some((layer) => layer.className.includes("#17110f1a"))).toBe(true);
    expect(layers.some((layer) => layer.classList.contains("bg-ink-950/70"))).toBe(false);
  });

  it("omits overlay layers when overlay is none", () => {
    const { container } = render(
      <MediaFrame image={image} overlay="none">
        <p>Sem overlay</p>
      </MediaFrame>,
    );

    expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it("keeps vertical baseline padding in backdrop mode when padding is none", () => {
    render(
      <MediaFrame image={image} layout="backdrop" padding="none">
        <p>Sem padding</p>
      </MediaFrame>,
    );

    const content = screen.getByText("Sem padding").closest("div");
    expect(content).toHaveClass("py-6");
    expect(content).toHaveClass("sm:py-8");
  });

  it("supports banner, hero and cta min heights", () => {
    const { container, rerender } = render(
      <MediaFrame image={image} layout="backdrop" minHeight="banner">
        <p>Banner</p>
      </MediaFrame>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("min-h-[14rem]");
    expect(root).toHaveClass("sm:min-h-[18rem]");

    rerender(
      <MediaFrame image={image} layout="backdrop" minHeight="cta">
        <p>CTA</p>
      </MediaFrame>,
    );

    expect(container.firstElementChild).toHaveClass("min-h-[24rem]");
    expect(container.firstElementChild).toHaveClass("sm:min-h-[28rem]");
  });

  it("extends hero and banner backdrops behind the header when underHeader is set", () => {
    const { container, rerender } = render(
      <MediaFrame image={image} layout="backdrop" minHeight="hero" underHeader>
        <p>Hero sob o header</p>
      </MediaFrame>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("-mt-[4.5rem]");
    expect(root).toHaveClass("min-h-[100svh]");
    const heroContent = screen.getByText("Hero sob o header").closest("div");
    expect(heroContent).toHaveClass("pt-[4.5rem]");
    expect(heroContent).toHaveClass("pb-6");

    rerender(
      <MediaFrame image={image} layout="backdrop" minHeight="banner" underHeader>
        <p>Banner sob o header</p>
      </MediaFrame>,
    );

    expect(container.firstElementChild).toHaveClass("-mt-[4.5rem]");
    expect(container.firstElementChild).toHaveClass("min-h-[calc(14rem+4.5rem)]");
    expect(container.firstElementChild).toHaveClass("sm:min-h-[calc(18rem+4.5rem)]");
  });
});
