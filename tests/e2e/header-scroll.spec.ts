import { expect, test, type Page } from "@playwright/test";
import { openMobilePanel } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const CLEAR = "rgba(0, 0, 0, 0)";
const SOLID_BACKGROUND: RgbaColor = [246, 243, 238, 0.95];
const INK_100: RgbaColor = [231, 223, 215, 1];
const CREAM: RgbaColor = [246, 243, 238, 1];
const CREAM_MUTED: RgbaColor = [246, 243, 238, 0.8];
const INK_900: RgbaColor = [36, 26, 23, 1];
const INK_700: RgbaColor = [74, 58, 52, 1];
const SOLID_BACKDROP = "blur(8px)";
const SCROLLED_Y = 300;

type RgbaColor = [number, number, number, number];

type HeaderStyleSnapshot = {
  position: string;
  top: number;
  height: number;
  backgroundColor: string;
  backgroundColorRgba: RgbaColor;
  borderBottomColor: string;
  borderBottomColorRgba: RgbaColor;
  borderBottomWidth: string;
  backdropFilter: string;
  scrollY: number;
};

type TransitionSnapshot = {
  property: string;
  duration: string;
};

type ContentColors = {
  brand: RgbaColor;
  nav: RgbaColor;
  cta: RgbaColor;
};

async function headerSnapshot(page: Page): Promise<HeaderStyleSnapshot> {
  return page.evaluate(() => {
    const header = document.querySelector("header");
    if (!header) throw new Error("Header not found");
    const style = getComputedStyle(header);
    const rect = header.getBoundingClientRect();
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas context unavailable");
    const toRgba = (color: string): [number, number, number, number] => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const data = context.getImageData(0, 0, 1, 1).data;
      return [data[0], data[1], data[2], Math.round((data[3] / 255) * 1000) / 1000];
    };
    return {
      position: style.position,
      top: rect.top,
      height: rect.height,
      backgroundColor: style.backgroundColor,
      backgroundColorRgba: toRgba(style.backgroundColor),
      borderBottomColor: style.borderBottomColor,
      borderBottomColorRgba: toRgba(style.borderBottomColor),
      borderBottomWidth: style.borderBottomWidth,
      backdropFilter: style.backdropFilter,
      scrollY: window.scrollY,
    };
  });
}

async function readTransition(page: Page): Promise<TransitionSnapshot> {
  return page.evaluate(() => {
    const header = document.querySelector("header");
    if (!header) throw new Error("Header not found");
    const style = getComputedStyle(header);
    return {
      property: style.transitionProperty,
      duration: style.transitionDuration,
    };
  });
}

async function readContentColors(page: Page): Promise<ContentColors> {
  return page.evaluate(() => {
    const header = document.querySelector("header");
    if (!header) throw new Error("Header not found");
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas context unavailable");
    const toRgba = (color: string): [number, number, number, number] => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      const data = context.getImageData(0, 0, 1, 1).data;
      return [data[0], data[1], data[2], Math.round((data[3] / 255) * 1000) / 1000];
    };
    const colorFor = (label: string) => {
      const link = Array.from(header.querySelectorAll("a")).find(
        (node) => (node.textContent ?? "").trim() === label,
      );
      if (!link) throw new Error(`Link not found: ${label}`);
      const target =
        label === "Patas Amigas"
          ? Array.from(link.querySelectorAll("span")).find(
              (span) => (span.textContent ?? "").trim() === label,
            ) ?? link
          : link;
      return toRgba(getComputedStyle(target).color);
    };
    return {
      brand: colorFor("Patas Amigas"),
      nav: colorFor("A ONG"),
      cta: colorFor("Adotar agora"),
    };
  });
}

function colorMatches(actual: RgbaColor, expected: RgbaColor) {
  return (
    Math.abs(actual[0] - expected[0]) <= 2 &&
    Math.abs(actual[1] - expected[1]) <= 2 &&
    Math.abs(actual[2] - expected[2]) <= 2 &&
    Math.abs(actual[3] - expected[3]) <= 0.01
  );
}

async function expectSurface(page: Page, surface: "transparent" | "solid") {
  await expect
    .poll(async () => {
      const snapshot = await headerSnapshot(page);
      if (surface === "transparent") {
        return (
          snapshot.backgroundColorRgba[3] === 0 &&
          snapshot.borderBottomColorRgba[3] === 0 &&
          snapshot.backdropFilter === "none"
        );
      }
      return (
        colorMatches(snapshot.backgroundColorRgba, SOLID_BACKGROUND) &&
        colorMatches(snapshot.borderBottomColorRgba, INK_100) &&
        snapshot.backdropFilter === SOLID_BACKDROP
      );
    })
    .toBe(true);
}

async function expectStickyLayout(page: Page) {
  await expect
    .poll(async () => {
      const snapshot = await headerSnapshot(page);
      return {
        position: snapshot.position,
        top: Math.round(snapshot.top * 100) / 100,
        height: Math.round(snapshot.height * 100) / 100,
        borderBottomWidth: snapshot.borderBottomWidth,
      };
    })
    .toEqual({ position: "sticky", top: 0, height: 72, borderBottomWidth: "1px" });
}

async function scrollWindowTo(page: Page, top: number) {
  await page.evaluate((value) => window.scrollTo({ top: value, behavior: "instant" }), top);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(top);
}

test("header is transparent at the top with preserved sticky layout and visible content", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("banner")).toHaveCount(1);
  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Patas Amigas", exact: true })).toBeVisible();
  await expect(header.getByRole("navigation", { name: "Navegação principal" })).toBeVisible();
  await expect(header.getByRole("link", { name: "Adotar agora", exact: true })).toBeVisible();

  await expectStickyLayout(page);
  await expectSurface(page, "transparent");

  const heroTop = await page.evaluate(() => {
    const hero = document.querySelector("main img")?.closest(".group");
    return hero?.getBoundingClientRect().top ?? null;
  });
  expect(heroTop).toBe(0);

  const snapshot = await headerSnapshot(page);
  expect(snapshot.scrollY).toBe(0);
  expect(snapshot.backgroundColor).toBe(CLEAR);
  expect(snapshot.borderBottomColor).toBe(CLEAR);
  expect(snapshot.backdropFilter).toBe("none");
});

test("header becomes solid after scrolling and content colors switch from light to dark", async ({
  page,
}) => {
  await page.goto("/");
  await expectSurface(page, "transparent");
  const topColors = await readContentColors(page);
  expect(colorMatches(topColors.brand, CREAM)).toBe(true);
  expect(colorMatches(topColors.nav, CREAM_MUTED)).toBe(true);

  await scrollWindowTo(page, SCROLLED_Y);
  await expectSurface(page, "solid");
  await expectStickyLayout(page);

  const header = page.getByRole("banner");
  await expect(header.getByRole("link", { name: "Patas Amigas", exact: true })).toBeVisible();
  await expect(header.getByRole("navigation", { name: "Navegação principal" })).toBeVisible();
  await expect(header.getByRole("link", { name: "Adotar agora", exact: true })).toBeVisible();

  const scrolledColors = await readContentColors(page);
  expect(colorMatches(scrolledColors.brand, INK_900)).toBe(true);
  expect(colorMatches(scrolledColors.nav, INK_700)).toBe(true);
});

test("detail routes keep dark content colors over the transparent header", async ({ page }) => {
  await page.goto("/caes/bolinha");
  await expectSurface(page, "transparent");
  const topColors = await readContentColors(page);
  expect(colorMatches(topColors.brand, INK_900)).toBe(true);
  expect(colorMatches(topColors.nav, INK_700)).toBe(true);

  await scrollWindowTo(page, SCROLLED_Y);
  await expectSurface(page, "solid");
  const scrolledColors = await readContentColors(page);
  expect(colorMatches(scrolledColors.brand, INK_900)).toBe(true);
  expect(colorMatches(scrolledColors.nav, INK_700)).toBe(true);
});

test("header reverts to transparent when scrolling back to the top", async ({ page }) => {
  await page.goto("/");
  await expectSurface(page, "transparent");

  await scrollWindowTo(page, SCROLLED_Y);
  await expectSurface(page, "solid");

  await scrollWindowTo(page, 0);
  await expectSurface(page, "transparent");
  await expectStickyLayout(page);
});

test("header surface stays consistent across repeated scroll cycles", async ({ page }) => {
  await page.goto("/");
  const steps: Array<{ top: number; surface: "transparent" | "solid" }> = [
    { top: 0, surface: "transparent" },
    { top: SCROLLED_Y, surface: "solid" },
    { top: 0, surface: "transparent" },
    { top: SCROLLED_Y, surface: "solid" },
    { top: 0, surface: "transparent" },
  ];

  for (const step of steps) {
    await scrollWindowTo(page, step.top);
    await expectSurface(page, step.surface);
    await expectStickyLayout(page);
  }
});

test("secondary routes start transparent and turn solid on scroll", async ({ page }) => {
  for (const route of ["/caes", "/ong", "/caes/bolinha"]) {
    await page.goto(route);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expectSurface(page, "transparent");

    await scrollWindowTo(page, SCROLLED_Y);
    await expectSurface(page, "solid");
    await expectStickyLayout(page);
  }
});

test("header declares a background and border color transition over a positive duration", async ({
  page,
}) => {
  await page.goto("/");
  const transition = await readTransition(page);
  const properties = transition.property.split(",").map((value) => value.trim());
  expect(properties).toContain("background-color");
  expect(properties).toContain("border-color");
  expect(transition.property).not.toBe("none");

  const durations = transition.duration.split(",").map((value) => Number.parseFloat(value));
  expect(durations.length).toBeGreaterThan(0);
  expect(durations.every((value) => value > 0)).toBe(true);
  expect(Math.max(...durations)).toBeGreaterThan(0);
});

test("reduced motion toggles the header surface without transition", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const transition = await readTransition(page);
  const durations = transition.duration.split(",").map((value) => Number.parseFloat(value));
  const transitionsDisabled =
    transition.property === "none" || durations.every((value) => value === 0);
  expect(transitionsDisabled).toBe(true);

  await expectSurface(page, "transparent");
  await scrollWindowTo(page, SCROLLED_Y);
  await expectSurface(page, "solid");
  await scrollWindowTo(page, 0);
  await expectSurface(page, "transparent");
});

test("mobile menu opens at the transparent top and stays usable once scrolling turns the header solid", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expectSurface(page, "transparent");

  const { trigger, panel, triggerControl } = await openMobilePanel(page);
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toHaveAttribute("id", "mobile-navigation");
  await expect(panel.getByRole("button", { name: "Fechar menu", exact: true })).toBeFocused();
  await expectSurface(page, "transparent");

  await scrollWindowTo(page, SCROLLED_Y);
  await expectSurface(page, "solid");
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("link", { name: "Cães", exact: true })).toBeVisible();
  await expect(trigger).toBeVisible();

  const layout = await panel.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const header = document.querySelector("header");
    return {
      top: rect.top,
      headerBottom: header?.getBoundingClientRect().bottom ?? 0,
    };
  });
  expect(Math.abs(layout.top - layout.headerBottom)).toBeLessThanOrEqual(4);

  await panel.getByRole("button", { name: "Fechar menu", exact: true }).click();
  await expect(page.locator("#mobile-navigation")).toHaveCount(0);
  await expect(triggerControl).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
  await expectSurface(page, "solid");

  await scrollWindowTo(page, 0);
  await expectSurface(page, "transparent");
});
