import { expect, test, type Page } from "@playwright/test";
import {
  carouselCounter,
  collectVisibleHeadingLevels,
  expectHeadingHierarchy,
  expectNoDialog,
  expectNoOverflow,
  mobileMenuTrigger,
  openMobilePanel,
  SITE_ORIGIN,
} from "./helpers";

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

test("routes expose unique landmarks, named navigation, lang, ids and heading hierarchy", async ({
  page,
}) => {
  for (const route of routes) {
    await page.goto(route);
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("navigation", { name: "Navegação principal" })).toBeVisible();

    const navLabels = await page
      .locator("nav")
      .evaluateAll((nodes) => nodes.map((node) => (node.getAttribute("aria-label") ?? "").trim()));
    expect(navLabels.length).toBeGreaterThanOrEqual(2);
    expect(navLabels.every((label) => label.length > 0)).toBe(true);
    expect(new Set(navLabels).size).toBe(navLabels.length);

    const duplicates = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll("[id]")).map((node) => node.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicates, `Duplicate ids on ${route}`).toEqual([]);

    await expect(page.locator("h1")).toHaveCount(1);
    const levels = await collectVisibleHeadingLevels(page);
    expectHeadingHierarchy(levels);
  }
});

test("mobile menu is a non-modal disclosure under the header with focus and scroll behavior", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expectNoDialog(page);
  const { trigger, panel, triggerControl } = await openMobilePanel(page);

  await expectNoDialog(page);
  await expect(triggerControl).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toHaveAttribute("id", "mobile-navigation");
  await expect(panel).not.toHaveAttribute("aria-modal", "true");
  expect(await panel.evaluate((element) => element instanceof HTMLDialogElement)).toBe(false);
  expect(await panel.evaluate((element) => Boolean(element.closest("header")))).toBe(true);

  const layout = await panel.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const header = document.querySelector("header");
    const links = Array.from(element.querySelectorAll("a")).map((link) => {
      const linkRect = link.getBoundingClientRect();
      return { left: linkRect.left, right: linkRect.right };
    });
    return {
      x: rect.x,
      y: rect.y,
      right: rect.right,
      bottom: rect.bottom,
      headerBottom: header?.getBoundingClientRect().bottom ?? null,
      links,
      scrollWidth: (element as HTMLElement).scrollWidth,
      clientWidth: (element as HTMLElement).clientWidth,
    };
  });
  expect(layout.x).toBeGreaterThanOrEqual(0);
  expect(layout.right).toBeLessThanOrEqual(390.5);
  expect(layout.bottom).toBeLessThanOrEqual(844.5);
  expect(Math.abs(layout.y - (layout.headerBottom ?? 0))).toBeLessThanOrEqual(4);
  expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 1);
  for (const link of layout.links) {
    expect(link.left).toBeGreaterThanOrEqual(layout.x - 0.5);
    expect(link.right).toBeLessThanOrEqual(layout.right + 0.5);
  }

  await expect(panel.getByRole("navigation", { name: "Menu" })).toBeVisible();
  await expect(panel.getByRole("link")).toHaveCount(5);
  await expect(panel.getByRole("link", { name: "Adotar agora", exact: true })).toBeVisible();
  const closeButton = panel.getByRole("button", { name: "Fechar menu", exact: true });
  await expect(closeButton).toBeFocused();

  const scrollState = await page.evaluate(() => ({
    htmlOverflow: getComputedStyle(document.documentElement).overflowY,
    bodyOverflow: getComputedStyle(document.body).overflowY,
    htmlInlineOverflow: document.documentElement.style.overflow,
    bodyInlineOverflow: document.body.style.overflow,
  }));
  expect(scrollState.htmlOverflow).not.toBe("hidden");
  expect(scrollState.bodyOverflow).not.toBe("hidden");
  expect(scrollState.htmlInlineOverflow).not.toBe("hidden");
  expect(scrollState.bodyInlineOverflow).not.toBe("hidden");
  const beforeScroll = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollBy(0, 300));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(beforeScroll);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));

  await page.locator("main h1").dispatchEvent("click");
  await expect(panel).toBeVisible();
  await expectNoOverflow(page);

  await page.keyboard.press("Tab");
  const firstLink = await page.evaluate(() => {
    const active = document.activeElement as HTMLElement | null;
    return {
      text: (active?.textContent ?? "").trim(),
      inPanel: Boolean(active?.closest("#mobile-navigation")),
      tag: active?.tagName,
    };
  });
  expect(firstLink.inPanel).toBe(true);
  expect(firstLink.tag).toBe("A");
  for (let index = 0; index < 5; index += 1) {
    await page.keyboard.press("Tab");
  }
  const afterLinks = await page.evaluate(() => {
    const active = document.activeElement as HTMLElement | null;
    return {
      inPanel: Boolean(active?.closest("#mobile-navigation")),
      inMain: Boolean(active?.closest("main")),
    };
  });
  expect(afterLinks.inPanel).toBe(false);
  expect(afterLinks.inMain).toBe(true);
  await expect(trigger).toBeVisible();
});

async function expectPanelClosed(page: Page, triggerControl: ReturnType<typeof mobileMenuTrigger>) {
  await expect(page.locator("#mobile-navigation")).toHaveCount(0);
  await expect(triggerControl).toHaveAttribute("aria-expanded", "false");
  await expectNoDialog(page);
}

const closingMechanisms = ["link", "escape", "close button"] as const;

for (const mechanism of closingMechanisms) {
  test(`mobile menu closes via ${mechanism}, restores focus and avoids overflow`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const { trigger, panel, triggerControl } = await openMobilePanel(page);

    if (mechanism === "link") {
      await panel.getByRole("link", { name: "Cães", exact: true }).click();
      await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
    } else if (mechanism === "escape") {
      await page.keyboard.press("Escape");
      await expect(page).toHaveURL(`${SITE_ORIGIN}/`);
    } else {
      await panel.getByRole("button", { name: "Fechar menu", exact: true }).click();
      await expect(page).toHaveURL(`${SITE_ORIGIN}/`);
    }

    await expectPanelClosed(page, triggerControl);
    await expect(trigger).toBeFocused();
    await expect(trigger).toBeVisible();
    await expectNoOverflow(page);
  });
}

test("carousel controls expose regions, slides, counters and edge states", async ({ page }) => {
  await page.goto("/");
  const gallery = page.locator("#caes");
  const outer = gallery.getByRole("region", { name: "Conheça nossos cães", exact: true });
  await expect(outer).toHaveAttribute("aria-roledescription", "carrossel");
  await expect(
    outer.getByRole("button", { name: "Anterior — Conheça nossos cães" }),
  ).toBeDisabled();
  await expect(outer.getByRole("button", { name: "Próximo — Conheça nossos cães" })).toBeEnabled();
  await expect(carouselCounter(outer)).toHaveText("1 / 12");

  const cardCarousel = gallery.getByRole("region", { name: "Fotos de Bolinha", exact: true });
  await expect(cardCarousel).toHaveAttribute("aria-roledescription", "carrossel");
  const slides = cardCarousel.getByRole("group");
  await expect(slides).toHaveCount(4);
  await expect(slides.nth(0)).toHaveAttribute("aria-roledescription", "slide");
  await expect(slides.nth(0)).toHaveAttribute("aria-label", "1 de 4");
  await expect(slides.nth(3)).toHaveAttribute("aria-label", "4 de 4");

  const prev = cardCarousel.getByRole("button", { name: "Anterior — Fotos de Bolinha" });
  const next = cardCarousel.getByRole("button", { name: "Próximo — Fotos de Bolinha" });
  const counter = carouselCounter(cardCarousel);
  await expect(counter).toHaveText("1 / 4");
  await expect(prev).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.click();
  await expect(counter).toHaveText("2 / 4");
  await expect(prev).toBeEnabled();
  await next.click();
  await expect(counter).toHaveText("3 / 4");
  await next.click();
  await expect(counter).toHaveText("4 / 4");
  await expect(next).toBeDisabled();
  await expect(prev).toBeEnabled();
  await prev.click();
  await expect(counter).toHaveText("3 / 4");
});

test("keyboard tabbing exposes a visible focus indicator on home and listing", async ({ page }) => {
  for (const route of ["/", "/caes"]) {
    await page.goto(route);
    for (let index = 0; index < 12; index += 1) {
      await page.keyboard.press("Tab");
      const state = await page.evaluate(() => {
        const active = document.activeElement as HTMLElement | null;
        if (!active || active === document.body) return null;
        const style = getComputedStyle(active);
        const outlineVisible =
          style.outlineStyle !== "none" &&
          Number.parseFloat(style.outlineWidth) > 0 &&
          style.outlineColor !== "rgba(0, 0, 0, 0)";
        const shadowVisible = style.boxShadow !== "none" && style.boxShadow.trim().length > 0;
        return {
          tag: active.tagName,
          label:
            active.getAttribute("aria-label") ?? (active.textContent ?? "").trim().slice(0, 40),
          outlineVisible,
          shadowVisible,
        };
      });
      expect(state, `Tab step ${index} on ${route} left no focusable element`).not.toBeNull();
      expect(
        state?.outlineVisible || state?.shadowVisible,
        `Tab step ${index} on ${route} focused ${state?.tag} ${state?.label} without visible focus`,
      ).toBe(true);
    }
  }
});
