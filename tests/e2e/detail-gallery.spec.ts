import { expect, test } from "@playwright/test";
import { carouselCounter, toLocalImagePath } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("detail photo gallery cycles four local photos with button and keyboard controls", async ({
  page,
}) => {
  await page.goto("/caes/bolinha");
  await page.waitForLoadState("networkidle");
  const gallery = page.getByRole("region", { name: "Fotos de Bolinha", exact: true });
  await expect(gallery).toHaveCount(1);
  await expect(gallery.getByRole("group")).toHaveCount(4);

  const rawSources = await gallery
    .locator("img")
    .evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLImageElement).getAttribute("src") ?? ""),
    );
  const sources = rawSources.map(toLocalImagePath);
  expect(sources).toHaveLength(4);
  expect(new Set(sources).size).toBe(4);
  for (const source of sources) {
    expect(source).toMatch(/^\/images\/dogs\/[a-z]+\.webp$/);
  }

  const overlays = await gallery
    .locator('div[aria-hidden="true"], div[aria-hidden="true"] *')
    .evaluateAll((nodes) =>
      nodes.map((node) => ({
        pointerEvents: getComputedStyle(node).pointerEvents,
        backgroundImage: getComputedStyle(node).backgroundImage,
      })),
    );
  expect(overlays.length).toBeGreaterThan(0);
  expect(
    overlays.some(
      (overlay) => overlay.pointerEvents === "none" && overlay.backgroundImage.includes("gradient"),
    ),
  ).toBe(true);

  const prev = gallery.getByRole("button", { name: "Anterior — Fotos de Bolinha" });
  const next = gallery.getByRole("button", { name: "Próximo — Fotos de Bolinha" });
  const counter = carouselCounter(gallery);
  await expect(counter).toHaveText("1 / 4");
  await expect(prev).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.scrollIntoViewIfNeeded();
  await next.click();
  await expect(counter).toHaveText("2 / 4");
  await next.click();
  await expect(counter).toHaveText("3 / 4");
  await next.click();
  await expect(counter).toHaveText("4 / 4");
  await expect(next).toBeDisabled();
  await expect(prev).toBeEnabled();

  await prev.click();
  await expect(counter).toHaveText("3 / 4");
  await gallery.focus();
  await expect(gallery).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(counter).toHaveText("4 / 4");
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText("3 / 4");
});

test("related carousel cycles compact cards with single links and no card actions", async ({
  page,
}) => {
  await page.goto("/caes/rex");
  await page.waitForLoadState("networkidle");
  const related = page.getByRole("region", { name: "Outros cães para conhecer" });
  await expect(related.locator("article")).toHaveCount(11);

  const cardState = await related.locator("article").evaluateAll((nodes) =>
    nodes.map((article) => {
      const images = Array.from(article.querySelectorAll("img")).map(
        (image) => (image as HTMLImageElement).getAttribute("src") ?? "",
      );
      const links = Array.from(article.querySelectorAll("a[href]")).map((link) => ({
        text: (link.textContent ?? "").trim(),
        href: link.getAttribute("href"),
        ariaLabel: link.getAttribute("aria-label"),
      }));
      return {
        name: (article.querySelector("h3")?.textContent ?? "").trim(),
        images,
        links,
        buttons: article.querySelectorAll("button").length,
      };
    }),
  );
  for (const card of cardState) {
    expect(card.name.length).toBeGreaterThan(0);
    expect(card.images).toHaveLength(1);
    expect(toLocalImagePath(card.images[0])).toMatch(/^\/images\/dogs\/[a-z]+\.webp$/);
    expect(card.links).toEqual([
      {
        text: "Conhecer",
        href: expect.stringMatching(/^\/caes\/[a-z-]+$/),
        ariaLabel: `Conhecer ${card.name}`,
      },
    ]);
    expect(card.links[0].href).not.toBe("/caes/rex");
    expect(card.buttons).toBe(0);
  }

  const counter = carouselCounter(related);
  const prev = related.getByRole("button", { name: "Anterior — Outros cães para conhecer" });
  const next = related.getByRole("button", { name: "Próximo — Outros cães para conhecer" });
  await expect(counter).toHaveText("1 / 11");
  await expect(prev).toBeDisabled();
  await expect(next).toBeEnabled();
  await next.scrollIntoViewIfNeeded();
  await next.click();
  await expect(counter).toHaveText("2 / 11");
  await expect(prev).toBeEnabled();
  await prev.click();
  await expect(counter).toHaveText("1 / 11");
});
