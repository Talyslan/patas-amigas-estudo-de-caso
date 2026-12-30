import { expect, test } from "@playwright/test";
import {
  collectVisibleHeadingLevels,
  expectHeadingHierarchy,
  STAT_ENTRIES,
  statFinalValue,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("ngo page presents story, stats, commitments and calls to action", async ({ page }) => {
  await page.goto("/ong");
  const main = page.getByRole("main");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    main.getByRole("heading", {
      level: 1,
      name: "Uma rede de cuidado feita por pessoas que amam cães",
    }),
  ).toBeVisible();
  await expect(main.getByRole("heading", { level: 2, name: "Nossa história" })).toBeVisible();

  for (const stat of STAT_ENTRIES) {
    await expect(main.getByText(stat.label, { exact: true })).toBeVisible();
    expect(await statFinalValue(page, stat.value)).toBe(stat.value);
  }

  await expect(main.getByRole("heading", { level: 3, name: "Adoção responsável" })).toBeVisible();
  await expect(main.getByRole("heading", { level: 3, name: "Cuidado contínuo" })).toBeVisible();
  await expect(
    main.getByText("Orientação e acompanhamento de perto em cada adoção.", { exact: true }),
  ).toBeVisible();
  await expect(
    main.getByText("Castração, vacinação e acompanhamento", { exact: true }),
  ).toBeVisible();

  await expect(main.getByRole("link", { name: "Como adotar", exact: true })).toHaveAttribute(
    "href",
    "/adocao",
  );
  await expect(main.getByRole("link", { name: "Ver cães", exact: true })).toHaveAttribute(
    "href",
    "/caes",
  );

  const levels = await collectVisibleHeadingLevels(page);
  expectHeadingHierarchy(levels);
});

test("adoption page presents three steps, responsible guidance and calls to action", async ({
  page,
}) => {
  await page.goto("/adocao");
  const main = page.getByRole("main");

  await expect(page.locator("h1")).toHaveCount(1);
  await expect(
    main.getByRole("heading", { level: 1, name: "Adotar em três passos simples" }),
  ).toBeVisible();

  for (const step of [
    { number: "01", title: "Escolha seu cão" },
    { number: "02", title: "Converse com a ONG" },
    { number: "03", title: "Leve para casa" },
  ]) {
    await expect(main.getByText(step.number, { exact: true })).toBeVisible();
    await expect(
      main.getByRole("heading", { level: 3, name: step.title, exact: true }),
    ).toBeVisible();
  }

  await expect(
    main.getByRole("heading", { level: 2, name: "Orientação para adoção responsável" }),
  ).toBeVisible();
  await expect(main.getByRole("heading", { level: 3, name: "Adoção responsável" })).toBeVisible();
  await expect(main.getByRole("heading", { level: 3, name: "Cuidado contínuo" })).toBeVisible();

  await expect(
    main.getByRole("link", { name: "Ver cães para adoção", exact: true }),
  ).toHaveAttribute("href", "/caes");
  await expect(main.getByRole("link", { name: "Conhecer a ONG", exact: true })).toHaveAttribute(
    "href",
    "/ong",
  );

  const levels = await collectVisibleHeadingLevels(page);
  expectHeadingHierarchy(levels);
});
