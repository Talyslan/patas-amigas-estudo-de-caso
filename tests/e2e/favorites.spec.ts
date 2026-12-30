import { expect, test } from "@playwright/test";
import {
  cardNames,
  dogArticle,
  expectCleanConsole,
  expectNoHydrationWarnings,
  readFavoritesStorage,
  seedFavorites,
  trackConsole,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("toggles favorite, updates accessible state and persists the zustand format", async ({
  page,
}) => {
  const tracker = trackConsole(page);
  await page.goto("/caes");

  const bolinha = dogArticle(page, "Bolinha");
  const addButton = bolinha.getByRole("button", { name: "Favoritar Bolinha", exact: true });
  await expect(addButton).toHaveAttribute("aria-pressed", "false");
  await addButton.click();

  const removeButton = bolinha.getByRole("button", {
    name: "Remover Bolinha dos favoritos",
    exact: true,
  });
  await expect(removeButton).toBeVisible();
  await expect(removeButton).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados · 1 favorito salvo");

  const rawStorage = await readFavoritesStorage(page);
  expect(rawStorage).toBe(JSON.stringify({ state: { favorites: ["1"] }, version: 0 }));
  expect(JSON.parse(rawStorage ?? "{}")).toEqual({ state: { favorites: ["1"] }, version: 0 });

  expectCleanConsole(tracker);
});

test("reload preserves tofu and nina favorites without hydration errors", async ({ page }) => {
  const tracker = trackConsole(page);
  await page.goto("/caes");

  await dogArticle(page, "Tofu").getByRole("button", { name: "Favoritar Tofu" }).click();
  await dogArticle(page, "Nina").getByRole("button", { name: "Favoritar Nina" }).click();
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados · 2 favoritos salvos");

  await page.reload();
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados · 2 favoritos salvos");
  expect(await cardNames(page)).toEqual(["Bolinha", "Luna", "Tofu", "Mel", "Rex", "Nina"]);
  await expect(
    dogArticle(page, "Tofu").getByRole("button", { name: "Remover Tofu dos favoritos" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    dogArticle(page, "Nina").getByRole("button", { name: "Remover Nina dos favoritos" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    dogArticle(page, "Bolinha").getByRole("button", { name: "Favoritar Bolinha" }),
  ).toHaveAttribute("aria-pressed", "false");

  const rawStorage = await readFavoritesStorage(page);
  expect(JSON.parse(rawStorage ?? "{}")).toEqual({
    state: { favorites: ["3", "6"] },
    version: 0,
  });
  expectNoHydrationWarnings(tracker);
  expectCleanConsole(tracker);
});

test("favorites filter shows saved dogs and combines with size", async ({ page }) => {
  const tracker = trackConsole(page);
  await seedFavorites(page, ["1", "3", "6"]);
  await page.goto("/caes?favoritos=1");

  await expect(page.locator("main article")).toHaveCount(3);
  expect(await cardNames(page)).toEqual(["Bolinha", "Tofu", "Nina"]);
  await expect(page.getByRole("status")).toHaveText("3 cães encontrados · 3 favoritos salvos");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por favoritos" })
      .getByRole("link", { name: "Favoritos", exact: true }),
  ).toHaveAttribute("aria-current", "true");
  for (const name of ["Bolinha", "Tofu", "Nina"]) {
    await expect(
      dogArticle(page, name).getByRole("button", { name: `Remover ${name} dos favoritos` }),
    ).toHaveAttribute("aria-pressed", "true");
  }
  expectNoHydrationWarnings(tracker);
  expectCleanConsole(tracker);

  await page.goto("/caes?porte=pequeno&favoritos=1");
  await expect(page.locator("main article")).toHaveCount(2);
  expect(await cardNames(page)).toEqual(["Tofu", "Nina"]);
  await expect(page.getByRole("status")).toHaveText("2 cães encontrados · 3 favoritos salvos");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por Tamanho" })
      .getByRole("link", { name: "Pequeno", exact: true }),
  ).toHaveAttribute("aria-current", "true");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por favoritos" })
      .getByRole("link", { name: "Favoritos", exact: true }),
  ).toHaveAttribute("aria-current", "true");
});

test("seeding localStorage before first load converges without hydration warnings", async ({
  page,
}) => {
  const tracker = trackConsole(page);
  await seedFavorites(page, ["1", "3"]);
  await page.goto("/caes");

  expect(await cardNames(page)).toEqual(["Bolinha", "Luna", "Tofu", "Mel", "Rex", "Nina"]);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados · 2 favoritos salvos");
  await expect(
    dogArticle(page, "Bolinha").getByRole("button", { name: "Remover Bolinha dos favoritos" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    dogArticle(page, "Tofu").getByRole("button", { name: "Remover Tofu dos favoritos" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    dogArticle(page, "Luna").getByRole("button", { name: "Favoritar Luna" }),
  ).toHaveAttribute("aria-pressed", "false");

  const rawStorage = await readFavoritesStorage(page);
  expect(JSON.parse(rawStorage ?? "{}")).toEqual({
    state: { favorites: ["1", "3"] },
    version: 0,
  });
  expectNoHydrationWarnings(tracker);
  expectCleanConsole(tracker);
});

test("empty favorites view explains how to save favorites", async ({ page }) => {
  await page.goto("/caes?favoritos=1");
  await expect(page.getByRole("status")).toHaveText("0 cães encontrados");
  await expect(page.locator("main article")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Nenhum cão encontrado", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Salve seus favoritos tocando no coração ou ajuste os filtros para ver mais cães.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver todos os cães", exact: true })).toHaveAttribute(
    "href",
    "/caes",
  );
  await expect(page.getByRole("link", { name: "Limpar filtros" })).toHaveAttribute("href", "/caes");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por favoritos" })
      .getByRole("link", { name: "Favoritos", exact: true }),
  ).toHaveAttribute("aria-current", "true");
});

test("unfavoriting in the filtered view updates to the favorites empty state", async ({ page }) => {
  const tracker = trackConsole(page);
  await seedFavorites(page, ["3"]);
  await page.goto("/caes?favoritos=1");

  await expect(page.locator("main article")).toHaveCount(1);
  expect(await cardNames(page)).toEqual(["Tofu"]);
  await expect(page.getByRole("status")).toHaveText("1 cão encontrado · 1 favorito salvo");
  await dogArticle(page, "Tofu")
    .getByRole("button", { name: "Remover Tofu dos favoritos" })
    .click();

  await expect(page.locator("main article")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("0 cães encontrados");
  await expect(
    page.getByRole("heading", { name: "Nenhum cão encontrado", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Salve seus favoritos tocando no coração ou ajuste os filtros para ver mais cães.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver todos os cães", exact: true })).toHaveAttribute(
    "href",
    "/caes",
  );
  const rawStorage = await readFavoritesStorage(page);
  expect(JSON.parse(rawStorage ?? "{}")).toEqual({ state: { favorites: [] }, version: 0 });
  expectCleanConsole(tracker);
  expectNoHydrationWarnings(tracker);
});
