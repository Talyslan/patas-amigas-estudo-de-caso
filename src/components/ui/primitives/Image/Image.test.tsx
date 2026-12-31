import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Image } from "@/components/ui/primitives/Image/Image";

describe("Image primitive", () => {
  it("forwards alt text, dimensions and source to the rendered image", () => {
    render(
      <Image
        src="/images/dogs/bolinha.webp"
        alt="Cachorro caramelo ao ar livre"
        width={800}
        height={1000}
        sizes="25vw"
      />,
    );

    const image = screen.getByRole("img", { name: "Cachorro caramelo ao ar livre" });
    expect(image).toHaveAttribute("alt", "Cachorro caramelo ao ar livre");
    expect(image).toHaveAttribute("width", "800");
    expect(image).toHaveAttribute("height", "1000");
    expect(decodeURIComponent(image.getAttribute("src") ?? "")).toContain(
      "/images/dogs/bolinha.webp",
    );
    expect(image).toHaveAttribute("loading", "lazy");
  });

  it("respects an eager loading request", () => {
    render(
      <Image
        src="/images/dogs/tofu.webp"
        alt="Cachorro branco e castanho"
        width={800}
        height={1000}
        eager
      />,
    );

    const image = screen.getByRole("img", { name: "Cachorro branco e castanho" });
    expect(image).toHaveAttribute("loading", "eager");
  });

  it("supports the wide aspect ratio", () => {
    render(
      <Image
        src="/images/editorial/hero-home.webp"
        alt="Cão correndo no campo"
        width={2000}
        height={1400}
        aspect="wide"
      />,
    );

    expect(screen.getByRole("img", { name: "Cão correndo no campo" })).toHaveClass("aspect-video");
  });

  it("omits width and height attributes when fill is enabled", () => {
    render(
      <Image
        src="/images/editorial/hero-home.webp"
        alt="Cão correndo no campo"
        width={2000}
        height={1400}
        fill
        aspect="auto"
      />,
    );

    const image = screen.getByRole("img", { name: "Cão correndo no campo" });
    expect(image).not.toHaveAttribute("width");
    expect(image).not.toHaveAttribute("height");
    expect(image).toHaveClass("object-cover");
  });

  it("treats an empty alt as decorative", () => {
    render(<Image src="/images/dogs/nina.webp" alt="" width={800} height={1000} />);

    expect(screen.queryByRole("img")).toBeNull();
    const decorative = document.querySelector('img[alt=""]');
    expect(decorative).not.toBeNull();
    expect(decodeURIComponent(decorative?.getAttribute("src") ?? "")).toContain(
      "/images/dogs/nina.webp",
    );
  });
});
