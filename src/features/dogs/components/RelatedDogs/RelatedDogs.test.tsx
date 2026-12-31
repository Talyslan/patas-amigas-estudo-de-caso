import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RelatedDogs } from "@/features/dogs/components/RelatedDogs/RelatedDogs";
import { dogDetailCopy, dogs } from "@/features/dogs/data/dogs/dogs";
import { resetSwiperInstances, swiperInstances } from "@/test-utils/swiper-mock";

vi.mock("motion/react", async () => await import("@/test-utils/motion-mock"));
vi.mock("swiper", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/modules", async () => await import("@/test-utils/swiper-mock"));
vi.mock("swiper/css", () => ({}));

const related = dogs.filter((dog) => dog.slug !== "bolinha");

beforeEach(() => {
  resetSwiperInstances();
});

describe("RelatedDogs component", () => {
  it("renders eleven compact related cards in a five-per-view carousel", () => {
    render(<RelatedDogs dogs={related} title={dogDetailCopy.relatedTitle} />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Outros cães para conhecer" }),
    ).toBeInTheDocument();
    const region = screen.getByRole("region", { name: "Outros cães para conhecer" });
    const slides = within(region).getAllByRole("group");
    expect(slides).toHaveLength(11);
    expect(slides[0]).toHaveAttribute("aria-label", "1 de 11");
    expect(slides[10]).toHaveAttribute("aria-label", "11 de 11");
    expect(within(region).getByText("1 / 11")).toBeInTheDocument();

    const articles = within(region).getAllByRole("article");
    expect(articles).toHaveLength(11);
    expect(
      within(region)
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(related.map((dog) => dog.name));
    expect(within(region).queryByRole("heading", { level: 3, name: "Bolinha" })).toBeNull();

    expect(within(articles[0]).getAllByRole("img")).toHaveLength(1);
    expect(within(articles[0]).getByAltText(related[0].photos[0].alt)).toBeInTheDocument();
    expect(within(articles[0]).queryByRole("region")).toBeNull();
    expect(within(articles[0]).queryByText(related[0].description)).toBeNull();
    expect(within(articles[0]).queryByRole("link", { name: "Quero adotar" })).toBeNull();

    const links = within(region).getAllByRole("link", { name: /^Conhecer / });
    expect(links).toHaveLength(11);
    expect(links.map((link) => link.getAttribute("href"))).toEqual(
      related.map((dog) => `/caes/${dog.slug}`),
    );

    expect(swiperInstances).toHaveLength(1);
    expect(swiperInstances[0].options.slidesPerView).toBe(2);
    expect(swiperInstances[0].options.spaceBetween).toBe(16);
    expect(swiperInstances[0].options.breakpoints).toEqual({
      768: { slidesPerView: 5 },
    });
  });
});
