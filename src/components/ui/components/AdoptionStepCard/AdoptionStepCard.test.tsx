import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdoptionStepCard } from "@/components/ui/components/AdoptionStepCard/AdoptionStepCard";
import { Text } from "@/components/ui/primitives/Text";

describe("AdoptionStepCard component", () => {
  it("renders a zero-padded step, icon, title and description with full-height structure", () => {
    const { container } = render(
      <AdoptionStepCard
        step={1}
        title="Escolha seu cão"
        description="Explore a galeria e salve os favoritos."
        icon={
          <Text as="span" ariaHidden>
            ★
          </Text>
        }
      />,
    );

    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("★")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "Escolha seu cão" })).toBeInTheDocument();
    const description = screen.getByText("Explore a galeria e salve os favoritos.");
    expect(description).toBeInTheDocument();

    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("h-full");
    expect(root.querySelector(".h-full")).not.toBeNull();
    expect(description.parentElement).toHaveClass("min-w-0");
    expect(description.parentElement).toHaveClass("flex-1");
  });

  it("keeps larger step numbers padded and omits the icon when absent", () => {
    render(
      <AdoptionStepCard
        step={10}
        title="Leve para casa"
        description="Assine o termo de adoção responsável."
      />,
    );

    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("Leve para casa")).toBeInTheDocument();
    expect(screen.queryByText("★")).toBeNull();
  });
});
