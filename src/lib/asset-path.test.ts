import { afterEach, describe, expect, it, vi } from "vitest";
import { withBasePath } from "@/lib/asset-path";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("withBasePath", () => {
  it("keeps local paths unchanged without a base path", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    expect(withBasePath("/images/dogs/bolinha.webp")).toBe("/images/dogs/bolinha.webp");
  });

  it("prefixes public asset paths with the configured base path", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/patas-amigas-estudo-de-caso/");
    expect(withBasePath("/images/dogs/bolinha.webp")).toBe(
      "/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp",
    );
  });

  it("does not double-prefix or touch external and protocol-relative URLs", () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/patas-amigas-estudo-de-caso");
    expect(withBasePath("/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp")).toBe(
      "/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp",
    );
    expect(withBasePath("https://example.com/image.webp")).toBe(
      "https://example.com/image.webp",
    );
    expect(withBasePath("//cdn.example.com/image.webp")).toBe("//cdn.example.com/image.webp");
  });
});
