import { expect, test } from "@playwright/test";
import {
  cardNames,
  carouselCounter,
  dogArticle,
  DOG_NAMES,
  DOG_SLUGS,
  toLocalImagePath,
  uniqueDogHrefs,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("home gallery carousel shows 3 cards per view with all 12 dogs linked to their profiles", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  await expect(
    gallery.getByRole("heading", { level: 2, name: "Conheça nossos cães" }),
  ).toBeVisible();

  const outerCarousel = gallery.getByRole("region", { name: "Conheça nossos cães" });
  await expect(outerCarousel).toHaveCount(1);
  await expect(gallery.locator("article")).toHaveCount(12);
  expect(await cardNames(page, gallery)).toEqual([...DOG_NAMES]);

  const profileLinks = gallery.locator('a[href^="/caes/"]');
  await expect(profileLinks).toHaveCount(12);
  expect(await uniqueDogHrefs(profileLinks)).toEqual(DOG_SLUGS.map((slug) => `/caes/${slug}`));

  const allDogs = gallery.getByRole("link", { name: "Ver todos os cães", exact: true });
  await expect(allDogs).toHaveAttribute("href", "/caes");
});

test("each home gallery card exposes its photo carousel, links and actions without nested controls", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  await gallery
    .getByRole("heading", { level: 2, name: "Conheça nossos cães" })
    .scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      gallery
        .locator("article")
        .first()
        .evaluate((element) => element.getBoundingClientRect().width),
    )
    .toBeGreaterThan(320);
  const outerCounter = carouselCounter(
    gallery.getByRole("region", { name: "Conheça nossos cães" }),
  );
  await expect(outerCounter).toHaveText("1 / 12");

  const cardMetrics = await gallery.locator("article").evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      const image = node.querySelector("img")?.closest(".group")?.getBoundingClientRect();
      const controls = node.querySelector(".absolute.bottom-0")?.getBoundingClientRect();
      return {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        image: image
          ? {
              left: image.left - rect.left,
              top: image.top - rect.top,
              width: image.width,
              cardInnerWidth: rect.width - 2,
              bottom: image.bottom,
            }
          : null,
        controlsBottom: controls?.bottom ?? null,
      };
    }),
  );
  expect(cardMetrics).toHaveLength(12);
  for (const metrics of cardMetrics) {
    expect(Math.abs(metrics.width - cardMetrics[0].width)).toBeLessThanOrEqual(1);
    expect(Math.abs(metrics.height - cardMetrics[0].height)).toBeLessThanOrEqual(1);
    expect(metrics.image).not.toBeNull();
    expect(metrics.image?.left).toBeLessThanOrEqual(1);
    expect(metrics.image?.top).toBeLessThanOrEqual(1);
    expect(Math.abs((metrics.image?.width ?? 0) - (metrics.image?.cardInnerWidth ?? 0))).toBeLessThanOrEqual(
      1.5,
    );
    expect(metrics.controlsBottom).not.toBeNull();
    expect((metrics.controlsBottom ?? 0) - (metrics.image?.bottom ?? 0)).toBeLessThanOrEqual(1.5);
  }

  for (const [index, name] of DOG_NAMES.entries()) {
    const slug = DOG_SLUGS[index];
    const card = dogArticle(page, name, gallery);
    await expect(card.getByRole("heading", { level: 3, name, exact: true })).toBeVisible();

    const profileLink = card.getByRole("link", { name: `Conhecer ${name}`, exact: true });
    await expect(profileLink).toHaveAttribute("href", `/caes/${slug}`);
    const profileIcon = await profileLink.evaluate((node) =>
      Array.from(node.querySelectorAll("svg")).map((svg) => svg.getAttribute("aria-hidden")),
    );
    expect(profileIcon.length).toBeGreaterThan(0);
    expect(profileIcon.every((value) => value === "true")).toBe(true);

    const adoptLink = card.getByRole("link", { name: `Adotar ${name}`, exact: true });
    await expect(adoptLink).toHaveAttribute("href", /^https:\/\/wa\.me\/550000000000\?text=/);
    await expect(adoptLink).toHaveAttribute("target", "_blank");
    const adoptIcon = await adoptLink.evaluate((node) =>
      Array.from(node.querySelectorAll("svg")).map((svg) => svg.getAttribute("aria-hidden")),
    );
    expect(adoptIcon.length).toBeGreaterThan(0);
    expect(adoptIcon.every((value) => value === "true")).toBe(true);

    const favorite = card.getByRole("button", { name: `Favoritar ${name}`, exact: true });
    await expect(favorite).toHaveAttribute("aria-pressed", "false");

    const photoCarousel = card.getByRole("region", { name: `Fotos de ${name}`, exact: true });
    await expect(photoCarousel).toHaveCount(1);
    await expect(photoCarousel.getByRole("group")).toHaveCount(4);
    const slideLabels = await photoCarousel
      .getByRole("group")
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("aria-label")));
    expect(slideLabels).toEqual(["1 de 4", "2 de 4", "3 de 4", "4 de 4"]);

    const rawSources = await photoCarousel.locator("img").evaluateAll((nodes) =>
      nodes.map((node) => {
        const img = node as HTMLImageElement;
        return img.getAttribute("src") ?? img.src ?? "";
      }),
    );
    const imageState = rawSources.map(toLocalImagePath);
    expect(imageState).toHaveLength(4);
    for (const source of imageState) {
      expect(source).toMatch(/^\/images\/dogs\/[a-z]+\.webp$/);
    }

    await expect(
      photoCarousel.getByRole("button", { name: `Anterior — Fotos de ${name}` }),
    ).toBeDisabled();
    await expect(
      photoCarousel.getByRole("button", { name: `Próximo — Fotos de ${name}` }),
    ).toBeEnabled();
    await expect(carouselCounter(photoCarousel)).toHaveText("1 / 4");

    const nestedControls = await card.evaluate((element) => {
      const selector = 'a[href],button,input,select,textarea,[role="button"]';
      const interactive = Array.from(element.querySelectorAll(selector));
      return interactive.filter((node) => Boolean(node.parentElement?.closest(selector))).length;
    });
    expect(nestedControls).toBe(0);
  }

  await dogArticle(page, "Bolinha", gallery)
    .getByRole("button", { name: "Próximo — Fotos de Bolinha" })
    .click();
  await expect(
    carouselCounter(
      dogArticle(page, "Bolinha", gallery).getByRole("region", {
        name: "Fotos de Bolinha",
        exact: true,
      }),
    ),
  ).toHaveText("2 / 4");
  await expect(
    dogArticle(page, "Bolinha", gallery).getByRole("button", {
      name: "Anterior — Fotos de Bolinha",
    }),
  ).toBeEnabled();
  await expect(outerCounter).toHaveText("1 / 12");
});

test("home gallery outer carousel controls change counter and favorite toggles accessible state", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  const outerCarousel = gallery.getByRole("region", { name: "Conheça nossos cães" });
  const outerCounter = carouselCounter(outerCarousel);

  await expect(
    outerCarousel.getByRole("button", { name: "Anterior — Conheça nossos cães" }),
  ).toBeDisabled();
  const card = dogArticle(page, "Bolinha", gallery);
  const add = card.getByRole("button", { name: "Favoritar Bolinha", exact: true });
  await add.scrollIntoViewIfNeeded();
  await add.click();
  const remove = card.getByRole("button", {
    name: "Remover Bolinha dos favoritos",
    exact: true,
  });
  await expect(remove).toBeVisible();
  await expect(remove).toHaveAttribute("aria-pressed", "true");
  await remove.click();
  await expect(
    card.getByRole("button", { name: "Favoritar Bolinha", exact: true }),
  ).toHaveAttribute("aria-pressed", "false");

  const next = outerCarousel.getByRole("button", { name: "Próximo — Conheça nossos cães" });
  await next.scrollIntoViewIfNeeded();
  await expect(next).toBeEnabled();
  await next.click();
  await expect(outerCounter).toHaveText("2 / 12");
  await expect(
    outerCarousel.getByRole("button", { name: "Anterior — Conheça nossos cães" }),
  ).toBeEnabled();
});

test("carousel roots are keyboard focusable and arrow keys move only the focused carousel", async ({
  page,
}) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  const outerCarousel = gallery.getByRole("region", { name: "Conheça nossos cães", exact: true });
  const outerCounter = carouselCounter(outerCarousel);
  const card = dogArticle(page, "Bolinha", gallery);
  const cardCarousel = card.getByRole("region", { name: "Fotos de Bolinha", exact: true });
  const cardCounter = carouselCounter(cardCarousel);
  await expect(outerCounter).toHaveText("1 / 12");
  await expect(cardCounter).toHaveText("1 / 4");

  await outerCarousel.focus();
  await expect(outerCarousel).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(outerCounter).toHaveText("2 / 12");
  await expect(cardCounter).toHaveText("1 / 4");
  await page.keyboard.press("ArrowLeft");
  await expect(outerCounter).toHaveText("1 / 12");
  await expect(cardCounter).toHaveText("1 / 4");

  await cardCarousel.scrollIntoViewIfNeeded();
  await cardCarousel.focus();
  await expect(cardCarousel).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(cardCounter).toHaveText("2 / 4");
  await expect(outerCounter).toHaveText("1 / 12");
  await page.keyboard.press("ArrowLeft");
  await expect(cardCounter).toHaveText("1 / 4");
  await expect(outerCounter).toHaveText("1 / 12");
});

test("home gallery card action rows stay side-by-side on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const gallery = page.locator("#caes");
  await gallery
    .getByRole("heading", { level: 2, name: "Conheça nossos cães" })
    .scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      gallery
        .locator("article")
        .first()
        .evaluate((element) => element.getBoundingClientRect().width),
    )
    .toBeGreaterThan(320);

  const violations = await gallery.evaluate((element) =>
    Array.from(element.querySelectorAll("article"))
      .map((article) => {
        const links = Array.from(article.querySelectorAll("a[href]"));
        const profile = links.find((link) => (link.textContent ?? "").includes("Conhecer"));
        const adopt = links.find((link) =>
          (link.getAttribute("href") ?? "").startsWith("https://wa.me/"),
        );
        if (!profile || !adopt) {
          return {
            name: (article.querySelector("h3")?.textContent ?? "").trim(),
            sameRow: false,
            profileWidth: 0,
            adoptWidth: 0,
            profileTop: 0,
            adoptTop: 0,
            profileRight: 0,
            adoptLeft: 0,
            cardWidth: Math.round(article.getBoundingClientRect().width * 10) / 10,
          };
        }
        const profileRect = profile.getBoundingClientRect();
        const adoptRect = adopt.getBoundingClientRect();
        const sameRow =
          Math.abs(profileRect.top - adoptRect.top) <= 2 && adoptRect.left >= profileRect.right - 1;
        return {
          name: (article.querySelector("h3")?.textContent ?? "").trim(),
          sameRow,
          profileWidth: Math.round(profileRect.width * 10) / 10,
          adoptWidth: Math.round(adoptRect.width * 10) / 10,
          profileTop: Math.round(profileRect.top * 10) / 10,
          adoptTop: Math.round(adoptRect.top * 10) / 10,
          profileRight: Math.round(profileRect.right * 10) / 10,
          adoptLeft: Math.round(adoptRect.left * 10) / 10,
          cardWidth: Math.round(article.getBoundingClientRect().width * 10) / 10,
        };
      })
      .filter((row) => !row.sameRow || row.profileWidth <= 50 || row.adoptWidth <= 50),
  );
  expect(
    violations,
    `Home card action rows not side-by-side: ${JSON.stringify(violations)}`,
  ).toEqual([]);
});
