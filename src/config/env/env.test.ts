import { afterEach, describe, expect, it, vi } from "vitest";

const loadEnv = async (values: { basePath?: string; delay?: string } = {}) => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_BASE_PATH", values.basePath);
  vi.stubEnv("NEXT_PUBLIC_MOCK_API_DELAY_MS", values.delay);
  const { env } = await import("@/config/env/env");
  return env;
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("env", () => {
  it("uses defaults when public envs are absent", async () => {
    const env = await loadEnv();

    expect(env.NEXT_PUBLIC_BASE_PATH).toBe("");
    expect(env.NEXT_PUBLIC_MOCK_API_DELAY_MS).toBe(0);
  });

  it("normalizes the base path", async () => {
    expect((await loadEnv({ basePath: "/patas-amigas/" })).NEXT_PUBLIC_BASE_PATH).toBe(
      "/patas-amigas",
    );
    expect((await loadEnv({ basePath: "/" })).NEXT_PUBLIC_BASE_PATH).toBe("");
  });

  it("parses the mock delay as a non-negative integer", async () => {
    const env = await loadEnv({ delay: "250" });

    expect(env.NEXT_PUBLIC_MOCK_API_DELAY_MS).toBe(250);
  });

  it("rejects an invalid mock delay", async () => {
    await expect(loadEnv({ delay: "-1" })).rejects.toThrow();
    await expect(loadEnv({ delay: "abc" })).rejects.toThrow();
  });
});
