import { expect, test } from "@playwright/test";
import {
  boundingBox,
  cardNames,
  collectVisibleHeadingLevels,
  expectCleanConsole,
  expectHeadingHierarchy,
  hasDesktopStickySidebar,
  SITE_ORIGIN,
  trackConsole,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("lists all dogs with banner, heading structure and status", async ({ page }) => {
  const tracker = trackConsole(page);
  await page.goto("/caes");

  const bannerState = await page.evaluate(() => {
    const main = document.querySelector("main");
    const h1 = main?.querySelector("h1");
    const header = document.querySelector("header");
    const firstBlock = main?.firstElementChild;
    if (!main || !h1 || !header || !firstBlock) return null;
    const bannerRect = firstBlock.getBoundingClientRect();
    const h1Rect = h1.getBoundingClientRect();
    return {
      bannerTop: bannerRect.top,
      bannerLeft: bannerRect.left,
      bannerWidth: bannerRect.width,
      headerBottom: header.getBoundingClientRect().bottom,
      h1Top: h1Rect.top,
      h1Bottom: h1Rect.bottom,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });
  expect(bannerState).not.toBeNull();
  if (!bannerState) throw new Error("Banner geometry unavailable");
  expect(bannerState.bannerTop).toBeLessThanOrEqual(0.5);
  expect(bannerState.bannerLeft).toBeGreaterThanOrEqual(-0.5);
  expect(Math.abs(bannerState.bannerWidth - bannerState.viewportWidth)).toBeLessThanOrEqual(1.5);
  expect(bannerState.h1Top).toBeGreaterThanOrEqual(bannerState.headerBottom);
  expect(bannerState.h1Top).toBeLessThanOrEqual(bannerState.headerBottom + 160);
  expect(bannerState.h1Bottom).toBeLessThanOrEqual(bannerState.viewportHeight);

  await expect(page.getByRole("heading", { level: 1, name: "Conheça nossos cães" })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Cães disponíveis para adoção" }),
  ).toHaveClass(/sr-only/);
  await expect(page.locator("main article")).toHaveCount(12);
  expect(await cardNames(page)).toEqual([
    "Bolinha",
    "Luna",
    "Tofu",
    "Mel",
    "Rex",
    "Nina",
    "Bento",
    "Cacau",
    "Duque",
    "Frida",
    "Pipoca",
    "Trovão",
  ]);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Paginação" })).toBeVisible();

  const levels = await collectVisibleHeadingLevels(page);
  expectHeadingHierarchy(levels);
  expectCleanConsole(tracker);
});

test("filters by size, energy and sex while combining parameters", async ({ page }) => {
  await page.goto("/caes");
  const porte = page.getByRole("navigation", { name: "Filtrar por Tamanho" });
  const energia = page.getByRole("navigation", { name: "Filtrar por Energia" });
  const sexo = page.getByRole("navigation", { name: "Filtrar por Sexo" });

  await porte.getByRole("link", { name: "Pequeno", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);
  await expect(page.getByRole("status")).toHaveText("4 cães encontrados");
  await expect(porte.getByRole("link", { name: "Pequeno", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(porte.getByRole("link", { name: "Todos", exact: true })).not.toHaveAttribute(
    "aria-current",
    "true",
  );

  await sexo.getByRole("link", { name: "Fêmea", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno&sexo=femea#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Nina", "Pipoca"]);
  await expect(page.getByRole("status")).toHaveText("2 cães encontrados");
  await expect(sexo.getByRole("link", { name: "Fêmea", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(porte.getByRole("link", { name: "Pequeno", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );

  await energia.getByRole("link", { name: "Alta", exact: true }).click();
  await expect(page).toHaveURL(
    `${SITE_ORIGIN}/caes?porte=pequeno&energia=alta&sexo=femea#caes-resultados`,
  );
  expect(await cardNames(page)).toEqual(["Pipoca"]);
  await expect(page.getByRole("status")).toHaveText("1 cão encontrado");
  await expect(energia.getByRole("link", { name: "Alta", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
});

test("clicking the active chip removes only its own parameter", async ({ page }) => {
  await page.goto("/caes?porte=pequeno&energia=media");
  const porte = page.getByRole("navigation", { name: "Filtrar por Tamanho" });
  const energia = page.getByRole("navigation", { name: "Filtrar por Energia" });
  await expect(page.getByRole("status")).toHaveText("2 cães encontrados");

  await porte.getByRole("link", { name: "Pequeno", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?energia=media#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Tofu", "Mel", "Bento", "Duque"]);
  await expect(page.getByRole("status")).toHaveText("4 cães encontrados");
  await expect(energia.getByRole("link", { name: "Média", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );
  await expect(porte.getByRole("link", { name: "Todos", exact: true })).toHaveAttribute(
    "aria-current",
    "true",
  );

  await energia.getByRole("link", { name: "Média", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes#caes-resultados`);
  expect(await cardNames(page)).toEqual([
    "Bolinha",
    "Luna",
    "Tofu",
    "Mel",
    "Rex",
    "Nina",
    "Bento",
    "Cacau",
    "Duque",
    "Frida",
    "Pipoca",
    "Trovão",
  ]);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
});

test("reload keeps the active filter", async ({ page }) => {
  await page.goto("/caes?porte=pequeno");
  await expect(page.getByRole("status")).toHaveText("4 cães encontrados");

  await page.reload();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno`);
  expect(await cardNames(page)).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);
  await expect(page.getByRole("status")).toHaveText("4 cães encontrados");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por Tamanho" })
      .getByRole("link", { name: "Pequeno", exact: true }),
  ).toHaveAttribute("aria-current", "true");
});

test("canonicalizes invalid query strings with redirects and strips adotar", async ({ page }) => {
  const cases = [
    { from: "/caes?porte=invalido&energia=alta", to: "/caes?energia=alta" },
    { from: "/caes?desconhecido=1", to: "/caes" },
    { from: "/caes?adotar=nao-existe", to: "/caes" },
    { from: "/caes?adotar=bolinha", to: "/caes" },
    { from: "/caes?adotar=nao-existe&porte=pequeno", to: "/caes?porte=pequeno" },
    { from: "/caes?porte=pequeno&adotar=bolinha", to: "/caes?porte=pequeno" },
    { from: "/caes?favoritos=0", to: "/caes" },
    { from: "/caes?energia=alta&porte=pequeno", to: "/caes?porte=pequeno&energia=alta" },
    { from: "/caes?porte=", to: "/caes" },
  ];

  for (const entry of cases) {
    await page.goto(entry.from);
    await expect(page).toHaveURL(`${SITE_ORIGIN}${entry.to}`);
    await expect(page.locator("dialog")).toHaveCount(0);
  }

  await page.goto("/caes?porte=invalido&energia=alta");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?energia=alta`);
  expect(await cardNames(page)).toEqual(["Bolinha", "Luna", "Rex", "Frida", "Pipoca"]);
  await expect(page.getByRole("status")).toHaveText("5 cães encontrados");
});

test("clear filters link appears only with active filters and resets the query", async ({
  page,
}) => {
  await page.goto("/caes");
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveCount(0);

  await page.goto("/caes?porte=pequeno");
  const clearLink = page.getByRole("link", { name: "Limpar filtros" });
  await expect(clearLink).toBeVisible();
  await expect(clearLink).toHaveAttribute("href", "/caes");
  await clearLink.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
  await expect(page.locator("main article")).toHaveCount(12);
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveCount(0);

  await page.goto("/caes?q=trovao");
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toBeVisible();

  await page.goto("/caes?pagina=2");
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveCount(0);

  await page.goto("/caes?adotar=bolinha");
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveCount(0);
});

test("empty results explain the situation and offer a reset", async ({ page }) => {
  await page.goto("/caes?porte=pequeno&energia=alta&sexo=macho");
  await expect(page.getByRole("status")).toHaveText("0 cães encontrados");
  await expect(page.locator("main article")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Nenhum cão encontrado", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Ajuste os filtros para ver outros cães disponíveis para adoção.", {
      exact: true,
    }),
  ).toBeVisible();

  const resetLink = page.getByRole("link", { name: "Ver todos os cães", exact: true });
  await expect(resetLink).toBeVisible();
  await expect(resetLink).toHaveAttribute("href", "/caes");
  await resetLink.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
  await expect(page.locator("main article")).toHaveCount(12);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
});

test("status pluralization covers zero, one, two and twelve results", async ({ page }) => {
  const cases = [
    { path: "/caes", expected: "12 cães encontrados" },
    { path: "/caes?porte=pequeno", expected: "4 cães encontrados" },
    { path: "/caes?porte=pequeno&energia=media", expected: "2 cães encontrados" },
    { path: "/caes?porte=pequeno&energia=alta", expected: "1 cão encontrado" },
    { path: "/caes?porte=pequeno&energia=alta&sexo=macho", expected: "0 cães encontrados" },
  ];
  for (const entry of cases) {
    await page.goto(entry.path);
    await expect(page.getByRole("status")).toHaveText(entry.expected);
  }
});

test("listing shows a sticky sidebar on desktop and stacks filters on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/caes");
  expect(await hasDesktopStickySidebar(page)).toBe(true);

  const search = page.getByRole("search", { name: "Buscar cães" });
  const resultsHeading = page.locator("#caes-resultados [role='status']");
  const searchBox = await boundingBox(search);
  const resultsBox = await boundingBox(resultsHeading);
  expect(searchBox.x + searchBox.width).toBeLessThanOrEqual(resultsBox.x);
  await expect(page.getByRole("navigation", { name: "Filtrar por Tamanho" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Filtrar por Sexo" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Filtrar por favoritos" })).toBeVisible();

  await page.evaluate(() => window.scrollTo({ top: 700, behavior: "instant" }));
  await expect
    .poll(() => search.evaluate((element) => element.getBoundingClientRect().top))
    .toBeGreaterThanOrEqual(72);
  await expect
    .poll(() => search.evaluate((element) => element.getBoundingClientRect().top))
    .toBeLessThanOrEqual(130);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  expect(await hasDesktopStickySidebar(page)).toBe(false);
  const mobileSearchBox = await boundingBox(search);
  const mobileResultsBox = await boundingBox(resultsHeading);
  expect(mobileSearchBox.y + mobileSearchBox.height).toBeLessThanOrEqual(mobileResultsBox.y);
  await expect(page.getByRole("navigation", { name: "Filtrar por Tamanho" })).toBeVisible();
});
