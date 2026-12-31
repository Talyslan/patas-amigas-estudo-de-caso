import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CurveDivider } from "@/components/ui/primitives/CurveDivider";
import { Section } from "@/components/ui/primitives/Section/Section";

describe("Section primitive", () => {
  it("renders a plain section with id, scroll margin and content", () => {
    const { container } = render(
      <Section id="caes" tone="plain" spacing="compact">
        <p>Conteúdo</p>
      </Section>,
    );

    const section = container.querySelector("section#caes");
    expect(section).not.toBeNull();
    expect(section).toHaveClass("scroll-mt-24");
    expect(section).toHaveClass("bg-cream");
    expect(screen.getByText("Conteúdo")).toBeInTheDocument();
  });

  it("supports muted grain and dark tones", () => {
    const { container, rerender } = render(
      <Section tone="muted" grain>
        <p>Areia</p>
      </Section>,
    );

    expect(container.querySelector("section")).toHaveClass("surface-grain");
    expect(container.querySelector("section")).toHaveClass("bg-sand-100");

    rerender(
      <Section tone="dark" spacing="xl">
        <p>Escuro</p>
      </Section>,
    );

    expect(container.querySelector("section")).toHaveClass("bg-ink-950");
  });

  it("renders a decorative bottom curve flushed after the content", () => {
    const { container } = render(
      <Section bottomCurve={{ tone: "ink", shape: "wave" }}>
        <p>Seção</p>
      </Section>,
    );

    const curve = container.querySelector("svg[aria-hidden='true']");
    expect(curve).not.toBeNull();
    expect(curve).not.toHaveClass("translate-y-full");
    expect(container.querySelector("path")).toHaveClass("fill-ink-950");
  });

  it("drops flipped curves down to meet the next section", () => {
    const { container } = render(
      <Section
        tone="muted"
        bottomCurve={{ tone: "ink", shape: "wave", flip: true, offset: "drop" }}
      >
        <p>Declaração</p>
      </Section>,
    );

    const curve = container.querySelector("svg[aria-hidden='true']");
    expect(curve).toHaveClass("-scale-y-100");
    expect(curve).toHaveClass("translate-y-full");
  });
});

describe("CurveDivider primitive", () => {
  it("supports arch and sand tone", () => {
    const { container } = render(<CurveDivider tone="sand" shape="arch" />);

    const svg = container.firstElementChild;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("preserveAspectRatio", "none");
    expect(svg).toHaveClass("overflow-visible");
    expect(container.querySelector("path")).toHaveClass("fill-sand-100");
  });

  it("supports drop offset and flip", () => {
    const { container } = render(<CurveDivider tone="cream" flip offset="drop" />);

    const svg = container.firstElementChild;
    expect(svg).toHaveClass("-scale-y-100");
    expect(svg).toHaveClass("translate-y-full");
    expect(container.querySelector("path")).toHaveClass("fill-cream");
  });
});
