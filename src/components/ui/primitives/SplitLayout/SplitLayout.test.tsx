import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SplitLayout } from "@/components/ui/primitives/SplitLayout/SplitLayout";

describe("SplitLayout primitive", () => {
  it("renders even columns with media on the left by default", () => {
    const { container } = render(
      <SplitLayout media={<p>Mídia</p>}>
        <p>Conteúdo</p>
      </SplitLayout>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("grid");
    expect(root).toHaveClass("md:grid-cols-2");
    const mediaWrapper = screen.getByText("Mídia").parentElement;
    const contentWrapper = screen.getByText("Conteúdo").parentElement;
    expect(mediaWrapper).toHaveClass("md:order-1");
    expect(contentWrapper).toHaveClass("md:order-2");
  });

  it("supports wide ratio and right media side", () => {
    const { container } = render(
      <SplitLayout mediaSide="right" ratio="wide" media={<p>Mídia</p>}>
        <p>Conteúdo</p>
      </SplitLayout>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("md:grid-cols-[5fr_7fr]");
    expect(screen.getByText("Mídia").parentElement).toHaveClass("md:order-2");
    expect(screen.getByText("Conteúdo").parentElement).toHaveClass("md:order-1");
  });

  it("supports sidebar ratio with sticky media and centered alignment", () => {
    const { container } = render(
      <SplitLayout mediaSide="left" ratio="sidebar" mediaSticky align="center" media={<p>Mídia</p>}>
        <p>Conteúdo</p>
      </SplitLayout>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("lg:grid-cols-[22rem_1fr]");
    expect(root).toHaveClass("items-center");
    const mediaWrapper = screen.getByText("Mídia").parentElement;
    expect(mediaWrapper).toHaveClass("lg:sticky");
    expect(mediaWrapper).toHaveClass("lg:top-24");
    expect(mediaWrapper).toHaveClass("lg:self-start");
    expect(screen.getByText("Conteúdo").parentElement).toHaveClass("lg:order-2");
  });
});
