import { expect, test } from "@playwright/test";
import { dogArticle, isStaticNonInteractive } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const routes = [
  "/",
  "/caes",
  "/caes/bolinha",
  "/ong",
  "/adocao",
  "/caes/inexistente",
  "/nao-existe",
];

test("every link and enabled button exposes a pointer cursor on every route", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const state = await page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll("a[href], button"));
      const invalid: string[] = [];
      let disabledCount = 0;
      for (const element of elements) {
        const cursor = getComputedStyle(element).cursor;
        const isDisabled = element instanceof HTMLButtonElement && element.disabled;
        const label =
          element.getAttribute("aria-label") ?? (element.textContent ?? "").trim().slice(0, 40);
        if (isDisabled) {
          disabledCount += 1;
          if (cursor !== "not-allowed") {
            invalid.push(`${element.tagName}:${label}:disabled:${cursor}`);
          }
        } else if (cursor !== "pointer") {
          invalid.push(`${element.tagName}:${label}:${cursor}`);
        }
      }
      return { total: elements.length, invalid, disabledCount };
    });
    expect(state.total).toBeGreaterThan(0);
    expect(state.invalid, `Unexpected cursor styles on ${route}`).toEqual([]);
  }
});

test("disabled carousel edge buttons use not-allowed while enabled controls stay pointer", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  const outerPrev = gallery.getByRole("button", { name: "Anterior — Conheça nossos cães" });
  const outerNext = gallery.getByRole("button", { name: "Próximo — Conheça nossos cães" });
  await expect(outerPrev).toBeDisabled();
  expect(await outerPrev.evaluate((element) => getComputedStyle(element).cursor)).toBe(
    "not-allowed",
  );
  expect(await outerNext.evaluate((element) => getComputedStyle(element).cursor)).toBe("pointer");

  const cardPrev = dogArticle(page, "Bolinha", gallery).getByRole("button", {
    name: "Anterior — Fotos de Bolinha",
  });
  const cardNext = dogArticle(page, "Bolinha", gallery).getByRole("button", {
    name: "Próximo — Fotos de Bolinha",
  });
  await expect(cardPrev).toBeDisabled();
  expect(await cardPrev.evaluate((element) => getComputedStyle(element).cursor)).toBe(
    "not-allowed",
  );
  expect(await cardNext.evaluate((element) => getComputedStyle(element).cursor)).toBe("pointer");
});

test("static cards and decorative map are not pointer or focusable", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  expect(await isStaticNonInteractive(main.getByText("+45", { exact: true }))).toBe(true);
  expect(
    await isStaticNonInteractive(
      main.getByRole("heading", { level: 2, name: "Cada adoção transforma duas vidas." }),
    ),
  ).toBe(true);

  const locationSection = page
    .getByRole("heading", { level: 2, name: "Onde estamos", exact: true })
    .locator("xpath=ancestor::section");
  const map = locationSection.locator('div[aria-hidden="true"]').first();
  expect(await isStaticNonInteractive(map)).toBe(true);

  await page.goto("/ong");
  const ongMain = page.getByRole("main");
  expect(
    await isStaticNonInteractive(
      ongMain.getByRole("heading", { level: 3, name: "Adoção responsável", exact: true }),
    ),
  ).toBe(true);
  expect(
    await isStaticNonInteractive(
      ongMain.getByRole("heading", { level: 3, name: "Cuidado contínuo", exact: true }),
    ),
  ).toBe(true);
});

test("active chips and pressed favorite buttons stay pointer", async ({ page }) => {
  await page.goto("/caes?porte=pequeno");
  const activeChip = page
    .getByRole("navigation", { name: "Filtrar por Tamanho" })
    .getByRole("link", { name: "Pequeno", exact: true });
  await expect(activeChip).toHaveAttribute("aria-current", "true");
  expect(await activeChip.evaluate((element) => getComputedStyle(element).cursor)).toBe("pointer");

  const favoriteButton = dogArticle(page, "Tofu").getByRole("button", {
    name: "Favoritar Tofu",
  });
  await favoriteButton.click();
  const pressedButton = dogArticle(page, "Tofu").getByRole("button", {
    name: "Remover Tofu dos favoritos",
  });
  await expect(pressedButton).toHaveAttribute("aria-pressed", "true");
  expect(await pressedButton.evaluate((element) => getComputedStyle(element).cursor)).toBe(
    "pointer",
  );
  expect(await activeChip.evaluate((element) => getComputedStyle(element).cursor)).toBe("pointer");
});
