import "@testing-library/jest-dom/vitest";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Grid } from "@/components/ui/primitives/Grid/Grid";

describe("Grid primitive", () => {
  it("supports five columns with responsive breakpoints", () => {
    const { container } = render(
      <Grid cols="five" gap="md">
        <p>Item</p>
      </Grid>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("grid");
    expect(root).toHaveClass("[&>*]:min-w-0");
    expect(root).toHaveClass("grid-cols-1");
    expect(root).toHaveClass("sm:grid-cols-2");
    expect(root).toHaveClass("md:grid-cols-3");
    expect(root).toHaveClass("lg:grid-cols-5");
    expect(root).toHaveClass("gap-6");
  });

  it("supports the twoWide ratio and large gap", () => {
    const { container } = render(
      <Grid cols="twoWide" gap="lg">
        <p>Item</p>
      </Grid>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("md:grid-cols-[5fr_7fr]");
    expect(root).toHaveClass("gap-10");
  });

  it("supports four columns and auto columns", () => {
    const { container, rerender } = render(
      <Grid cols="four" gap="sm">
        <p>Item</p>
      </Grid>,
    );

    expect(container.firstElementChild).toHaveClass("grid-cols-2");
    expect(container.firstElementChild).toHaveClass("md:grid-cols-4");
    expect(container.firstElementChild).toHaveClass("gap-4");

    rerender(
      <Grid cols="fourWide">
        <p>Item</p>
      </Grid>,
    );

    expect(container.firstElementChild).toHaveClass("grid-cols-1");
    expect(container.firstElementChild).toHaveClass("sm:grid-cols-2");
    expect(container.firstElementChild).toHaveClass("lg:grid-cols-3");
    expect(container.firstElementChild).toHaveClass("xl:grid-cols-4");

    rerender(
      <Grid cols="fourWide" rows="equal">
        <p>Item</p>
      </Grid>,
    );

    expect(container.firstElementChild).toHaveClass("auto-rows-fr");

    rerender(
      <Grid cols="auto">
        <p>Item</p>
      </Grid>,
    );

    expect(container.firstElementChild).toHaveClass("sm:grid-cols-2");
    expect(container.firstElementChild).toHaveClass("lg:grid-cols-4");
  });
});
