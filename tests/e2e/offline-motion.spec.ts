import { expect, test } from "@playwright/test";
import {
  expectAllImagesLocalAndLoaded,
  expectCleanConsole,
  expectNoHydrationWarnings,
  hasNoExternalRequests,
  isIdentityTransform,
  motionWrapperStyle,
  recordExternalRequests,
  seedFavorites,
  SITE_ORIGIN,
  trackConsole,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("reduced motion keeps reveal content visible without scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  const main = page.getByRole("main");
  const statement = main.getByRole("heading", {
    level: 2,
    name: "Cada adoção transforma duas vidas.",
  });
  const statementStyle = await motionWrapperStyle(statement);
  expect(statementStyle?.opacity).toBe("1");
  expect(statementStyle?.transform).toBe("none");

  const adoptionCta = page.locator("#adocao").getByRole("link", {
    name: "Como adotar",
    exact: true,
  });
  const adoptionStyle = await motionWrapperStyle(adoptionCta);
  expect(adoptionStyle?.opacity).toBe("1");
  expect(adoptionStyle?.transform).toBe("none");

  await page.goto("/caes");
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  for (const locator of [
    page.getByRole("main").getByRole("heading", { level: 1 }),
    page.getByRole("main").getByRole("heading", {
      level: 2,
      name: "Cães disponíveis para adoção",
    }),
  ]) {
    const style = await motionWrapperStyle(locator);
    expect(style?.opacity).toBe("1");
    expect(style?.transform).toBe("none");
  }
});

test("normal motion reveals content when scrolled into view", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const statement = page
    .getByRole("main")
    .getByRole("heading", { level: 2, name: "Cada adoção transforma duas vidas." });
  const before = await motionWrapperStyle(statement);
  expect(before).not.toBeNull();
  expect(before?.opacity === "1" && isIdentityTransform(before?.transform ?? "")).toBe(false);

  await statement.evaluate((element) => element.scrollIntoView({ block: "center" }));
  await expect
    .poll(async () => {
      const style = await motionWrapperStyle(statement);
      return Boolean(style && style.opacity === "1" && isIdentityTransform(style.transform));
    })
    .toBe(true);
});

test("every route makes zero external requests", async ({ page }) => {
  const requests = recordExternalRequests(page);
  const routes = [
    "/",
    "/caes?porte=pequeno",
    "/caes?pagina=2",
    "/caes/bolinha",
    "/caes/trovao",
    "/ong",
    "/adocao",
    "/caes/inexistente",
    "/nao-existe",
  ];
  for (const route of routes) {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await page.waitForLoadState("networkidle");
  }
  hasNoExternalRequests(requests);
});

test("local fonts, images and favicon are applied and loaded on every page", async ({ page }) => {
  await page.goto("/");
  const fontState = await page.evaluate(async () => {
    await document.fonts.ready;
    const h1 = document.querySelector("h1");
    const faces = Array.from(document.fonts).map((font) => ({
      family: font.family,
      status: font.status,
    }));
    const resources = performance
      .getEntriesByType("resource")
      .map((entry) => entry.name)
      .filter((name) => name.includes(".woff2"));
    return {
      h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
      bodyFont: getComputedStyle(document.body).fontFamily,
      status: document.fonts.status,
      faces,
      resources,
    };
  });
  expect(fontState.status).toBe("loaded");
  expect(fontState.h1Font).toContain("displayFont");
  expect(fontState.bodyFont).toContain("bodyFont");
  expect(fontState.h1Font).not.toBe(fontState.bodyFont);
  expect(fontState.resources.some((name) => name.includes("Anton_Regular"))).toBe(true);
  expect(fontState.resources.some((name) => name.includes("Manrope_Variable"))).toBe(true);
  expect(
    fontState.faces.some((face) => face.family.includes("displayFont") && face.status === "loaded"),
  ).toBe(true);
  expect(
    fontState.faces.some((face) => face.family.includes("bodyFont") && face.status === "loaded"),
  ).toBe(true);

  const iconLink = page.locator('link[rel~="icon"]');
  await expect(iconLink).toHaveCount(1);
  const iconHref = await iconLink.getAttribute("href");
  expect(iconHref ?? "").toContain("/icon.svg");
  const directIcon = await page.request.get(`${SITE_ORIGIN}/icon.svg`);
  expect(directIcon.status()).toBe(200);
  expect(directIcon.headers()["content-type"] ?? "").toContain("image/svg+xml");
  const linkedIcon = await page.request.get(
    new URL(iconHref ?? "/icon.svg", SITE_ORIGIN).toString(),
  );
  expect(linkedIcon.status()).toBe(200);

  const imageRoutes = [
    "/",
    "/caes",
    "/caes/bolinha",
    "/ong",
    "/adocao",
    "/caes/inexistente",
    "/nao-existe",
  ];
  for (const route of imageRoutes) {
    await page.goto(route);
    await expectAllImagesLocalAndLoaded(page);
  }
});

const consoleRoutes: Array<{ path: string; allowDocument404?: boolean }> = [
  { path: "/" },
  { path: "/caes" },
  { path: "/caes?pagina=2" },
  { path: "/caes/bolinha" },
  { path: "/ong" },
  { path: "/adocao" },
  { path: "/caes/inexistente", allowDocument404: true },
  { path: "/nao-existe", allowDocument404: true },
];

for (const entry of consoleRoutes) {
  test(`console and page errors stay clean on ${entry.path}`, async ({ page }) => {
    const tracker = trackConsole(page);
    const response = await page.goto(entry.path);
    if (entry.allowDocument404) {
      expect(response?.status()).toBe(404);
    }
    await page.waitForLoadState("networkidle");

    if (entry.allowDocument404) {
      await expect(
        page.getByRole("heading", { level: 1, name: "Esta página saiu para passear" }),
      ).toBeVisible();
    } else {
      await expect(page.getByRole("main")).toBeVisible();
    }

    expectCleanConsole(tracker, {
      allowDocument404: entry.allowDocument404,
      documentUrl: page.url(),
    });
  });
}

test("seeded favorites, carousel and mobile disclosure keep the console clean", async ({
  page,
}) => {
  const tracker = trackConsole(page);
  await seedFavorites(page, ["1", "3"]);
  await page.goto("/caes?favoritos=1");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("status")).toHaveText("2 cães encontrados · 2 favoritos salvos");
  const gallery = page.locator("main article").first().getByRole("region");
  const next = gallery.getByRole("button", { name: /^Próximo — Fotos de / });
  await next.click();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Abrir menu", exact: true });
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await page.waitForLoadState("networkidle");
  expectNoHydrationWarnings(tracker);
  expectCleanConsole(tracker);
});
