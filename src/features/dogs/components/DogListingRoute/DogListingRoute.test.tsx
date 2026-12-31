import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DogListingRoute } from "@/features/dogs/components/DogListingRoute/DogListingRoute";
import { dogListingCopy, dogs } from "@/features/dogs/data/dogs/dogs";
import { resetFavoritesStore } from "@/test-utils/favorites";
import { redirectMock, useSearchParamsMock } from "@/test-utils/navigation-mock";
import { resetSwiperInstances } from "@/test-utils/swiper-mock";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("next/navigation", async () => await import("@/test-utils/navigation-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

beforeEach(() => {
  resetFavoritesStore();
  resetSwiperInstances();
  redirectMock.mockReset();
  useSearchParamsMock.mockReset();
});

describe("DogListingRoute component", () => {
  it("renders the listing from the current canonical search params", () => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams("q=bolinha"));

    render(<DogListingRoute dogs={dogs} copy={dogListingCopy} />);

    expect(screen.getByRole("searchbox", { name: "Buscar cães" })).toHaveValue("bolinha");
    expect(screen.getByRole("status")).toHaveTextContent("1 cão encontrado");
    expect(redirectMock).not.toHaveBeenCalled();
  });

  it("redirects non-canonical query strings to the canonical listing URL", () => {
    useSearchParamsMock.mockReturnValue(new URLSearchParams("porte=grande&q=rex"));
    redirectMock.mockImplementation(() => {
      throw new Error("NEXT_REDIRECT");
    });

    expect(() => render(<DogListingRoute dogs={dogs} copy={dogListingCopy} />)).toThrow(
      "NEXT_REDIRECT",
    );
    expect(redirectMock).toHaveBeenCalledWith("/caes?q=rex&porte=grande");
  });
});
