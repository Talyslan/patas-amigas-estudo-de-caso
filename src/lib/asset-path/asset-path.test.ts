import { afterEach, describe, expect, it, vi } from "vitest";

const loadWithBasePath = async (basePath: string) => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_BASE_PATH", basePath);
  const { withBasePath } = await import("@/lib/asset-path/asset-path");
  return withBasePath;
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("withBasePath", () => {
  it("keeps local paths unchanged without a base path", async () => {
    const withBasePath = await loadWithBasePath("");
    expect(withBasePath("/images/dogs/bolinha.webp")).toBe("/images/dogs/bolinha.webp");
  });

  it("prefixes public asset paths with the configured base path", async () => {
    const withBasePath = await loadWithBasePath("/patas-amigas-estudo-de-caso/");
    expect(withBasePath("/images/dogs/bolinha.webp")).toBe(
      "/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp",
    );
  });

  it("does not double-prefix or touch external and protocol-relative URLs", async () => {
    const withBasePath = await loadWithBasePath("/patas-amigas-estudo-de-caso");
    expect(withBasePath("/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp")).toBe(
      "/patas-amigas-estudo-de-caso/images/dogs/bolinha.webp",
    );
    expect(withBasePath("https://example.com/image.webp")).toBe("https://example.com/image.webp");
    expect(withBasePath("//cdn.example.com/image.webp")).toBe("//cdn.example.com/image.webp");
  });
});
