import { expect, type Locator, type Page } from "@playwright/test";

export const SITE_ORIGIN = "http://localhost:3000";
export const FAVORITES_STORAGE_KEY = "patas-amigas:favorites";
export const WHATSAPP_NUMBER = "550000000000";

export const DOG_SLUGS = [
  "bolinha",
  "luna",
  "tofu",
  "mel",
  "rex",
  "nina",
  "bento",
  "cacau",
  "duque",
  "frida",
  "pipoca",
  "trovao",
] as const;

export const DOG_NAMES = [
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
] as const;

export const STAT_ENTRIES = [
  { value: "+45", label: "cães acolhidos e cuidados" },
  { value: "+320", label: "adoções responsáveis realizadas" },
  { value: "12", label: "anos protegendo animais" },
  { value: "80+", label: "voluntários apaixonados" },
] as const;

export type ConsoleRecord = {
  type: string;
  text: string;
  url: string;
};

export type ConsoleTracker = {
  records: ConsoleRecord[];
  pageErrors: string[];
};

export type ExternalRequestState = {
  external: string[];
  localCount: number;
};

export type MotionStyle = {
  opacity: string;
  transform: string;
};

export type StatReading = {
  accessible: string | null;
  textContent: string | null;
};

export function trackConsole(page: Page): ConsoleTracker {
  const tracker: ConsoleTracker = { records: [], pageErrors: [] };
  page.on("console", (message) => {
    tracker.records.push({
      type: message.type(),
      text: message.text(),
      url: message.location().url,
    });
  });
  page.on("pageerror", (error) => tracker.pageErrors.push(error.message));
  return tracker;
}

export function expectCleanConsole(
  tracker: ConsoleTracker,
  options: { allowDocument404?: boolean; documentUrl?: string } = {},
) {
  const hydrationRecords = tracker.records.filter((record) =>
    /hydrat|did not match|Minified React error/i.test(record.text),
  );
  expect(
    hydrationRecords,
    `Unexpected hydration messages: ${JSON.stringify(hydrationRecords)}`,
  ).toEqual([]);

  const documentPath = options.documentUrl ? new URL(options.documentUrl).pathname : undefined;
  const unexpected = tracker.records.filter((record) => {
    if (record.type !== "error" && record.type !== "warning") return false;
    if (options.allowDocument404 && record.type === "error") {
      const isResource404 =
        record.text.includes("Failed to load resource") && record.text.includes("404");
      const matchesDocument =
        documentPath !== undefined &&
        (record.url === options.documentUrl ||
          record.url.endsWith(documentPath) ||
          record.url.endsWith(options.documentUrl ?? ""));
      if (isResource404 && matchesDocument) return false;
    }
    return true;
  });
  expect(unexpected, `Unexpected console messages: ${JSON.stringify(unexpected)}`).toEqual([]);
  expect(tracker.pageErrors).toEqual([]);
}

export function expectNoHydrationWarnings(tracker: ConsoleTracker) {
  const hydrationRecords = tracker.records.filter((record) =>
    /hydrat|did not match|Minified React error/i.test(record.text),
  );
  expect(
    hydrationRecords,
    `Unexpected hydration messages: ${JSON.stringify(hydrationRecords)}`,
  ).toEqual([]);
}

export function recordExternalRequests(page: Page): ExternalRequestState {
  const state: ExternalRequestState = { external: [], localCount: 0 };
  page.on("request", (request) => {
    const url = request.url();
    if (url.startsWith("data:")) return;
    const parsed = new URL(url, SITE_ORIGIN);
    if (parsed.origin === SITE_ORIGIN) {
      state.localCount += 1;
      return;
    }
    state.external.push(url);
  });
  return state;
}

export function hasNoExternalRequests(state: ExternalRequestState) {
  expect(state.localCount).toBeGreaterThan(0);
  expect(state.external, `External requests: ${state.external.join(", ")}`).toEqual([]);
}

export async function seedFavorites(page: Page, ids: string[]) {
  const payload = JSON.stringify({ state: { favorites: ids }, version: 0 });
  await page.addInitScript(
    ({ key, value }) => {
      try {
        window.localStorage.setItem(key, value);
      } catch {
        return;
      }
    },
    { key: FAVORITES_STORAGE_KEY, value: payload },
  );
}

export async function readFavoritesStorage(page: Page) {
  return page.evaluate((key) => window.localStorage.getItem(key), FAVORITES_STORAGE_KEY);
}

export async function expectNoDialog(page: Page) {
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => document.querySelectorAll("dialog").length)).toBe(0);
}

export function mobileMenuTrigger(page: Page) {
  return page.getByRole("button", { name: "Abrir menu", exact: true });
}

export async function openMobilePanel(page: Page) {
  const trigger = mobileMenuTrigger(page);
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toHaveAttribute("aria-controls", "mobile-navigation");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = page.locator("#mobile-navigation");
  await expect(panel).toBeVisible();
  const triggerControl = page.locator('button[aria-controls="mobile-navigation"]');
  return { trigger, panel, triggerControl };
}

export async function collectVisibleHeadingLevels(page: Page): Promise<number[]> {
  return page.evaluate(() =>
    Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6"))
      .filter((node) => {
        const element = node as HTMLElement;
        return (
          element.getClientRects().length > 0 && getComputedStyle(element).visibility !== "hidden"
        );
      })
      .map((node) => Number(node.tagName.slice(1))),
  );
}

export function expectHeadingHierarchy(levels: number[]) {
  expect(levels.length).toBeGreaterThan(0);
  expect(levels[0]).toBe(1);
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  for (let index = 1; index < levels.length; index += 1) {
    expect(
      levels[index],
      `Heading jump at index ${index} in [${levels.join(",")}]`,
    ).toBeLessThanOrEqual(levels[index - 1] + 1);
  }
}

export async function expectNoOverflow(page: Page) {
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.documentElement.scrollWidth <= window.innerWidth &&
          document.body.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
}

export function isIdentityTransform(transform: string) {
  if (transform === "none" || transform === "") return true;
  const matrixMatch = /^matrix\((.+)\)$/.exec(transform);
  if (matrixMatch) {
    const values = matrixMatch[1].split(",").map((value) => Number(value.trim()));
    if (values.length !== 6) return false;
    const [a, b, c, d, tx, ty] = values;
    return (
      Math.abs(a - 1) < 0.01 &&
      Math.abs(b) < 0.01 &&
      Math.abs(c) < 0.01 &&
      Math.abs(d - 1) < 0.01 &&
      Math.abs(tx) < 0.5 &&
      Math.abs(ty) < 0.5
    );
  }
  const matrix3dMatch = /^matrix3d\((.+)\)$/.exec(transform);
  if (matrix3dMatch) {
    const values = matrix3dMatch[1].split(",").map((value) => Number(value.trim()));
    if (values.length !== 16) return false;
    const expected = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
    return values.every((value, index) => {
      const target = expected[index];
      const tolerance = index >= 12 ? 0.5 : 0.01;
      return Math.abs(value - target) < tolerance;
    });
  }
  return false;
}

export async function motionWrapperStyle(locator: Locator): Promise<MotionStyle | null> {
  return locator.evaluate((element) => {
    let node: HTMLElement | null = element.parentElement;
    while (node && !node.getAttribute("style")) {
      node = node.parentElement;
    }
    if (!node) return null;
    const style = getComputedStyle(node);
    return { opacity: style.opacity, transform: style.transform };
  });
}

export function toLocalImagePath(source: string) {
  const parsed = new URL(source, SITE_ORIGIN);
  if (parsed.pathname === "/_next/image") {
    return parsed.searchParams.get("url") ?? "";
  }
  return parsed.pathname;
}

export async function expectAllImagesLocalAndLoaded(page: Page) {
  const images = page.locator("img");
  const count = await images.count();
  expect(count).toBeGreaterThan(0);

  const sources = await images.evaluateAll((nodes) =>
    nodes.map((node) => {
      const img = node as HTMLImageElement;
      return img.currentSrc || img.src || img.getAttribute("src") || "";
    }),
  );
  for (const source of sources) {
    const localPath = toLocalImagePath(source);
    expect(localPath.startsWith("/images/"), `Unexpected image source: ${source}`).toBe(true);
  }

  for (let index = 0; index < count; index += 1) {
    const image = images.nth(index);
    const state = await image.evaluate((node) => {
      const img = node as HTMLImageElement;
      const rect = img.getBoundingClientRect();
      return {
        complete: img.complete && img.naturalWidth > 0 && img.naturalHeight > 0,
        horizontallyVisible:
          rect.width > 0 &&
          rect.height > 0 &&
          rect.right > 0 &&
          rect.left < window.innerWidth &&
          rect.top + window.scrollY > 0,
        pageTop: rect.top + window.scrollY,
      };
    });
    if (!state.horizontallyVisible || state.complete) continue;
    await page.evaluate(
      (top) => window.scrollTo({ top: Math.max(0, top - 160), behavior: "instant" }),
      state.pageTop,
    );
    await expect
      .poll(() =>
        image.evaluate((node) => {
          const img = node as HTMLImageElement;
          return img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
        }),
      )
      .toBe(true);
  }

  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll("img")).some((node) => {
          const img = node as HTMLImageElement;
          return img.complete && img.naturalWidth > 0 && img.naturalHeight > 0;
        }),
      ),
    )
    .toBe(true);
  return sources;
}

export function groupBoxesByRow(boxes: Array<{ x: number; y: number }>) {
  const rows: Array<{ y: number; count: number }> = [];
  for (const box of boxes) {
    const match = rows.find((candidate) => Math.abs(candidate.y - box.y) <= 2);
    if (match) match.count += 1;
    else rows.push({ y: box.y, count: 1 });
  }
  return rows.sort((a, b) => a.y - b.y).map((row) => row.count);
}

export async function expectFitsWithinViewportWidth(locator: Locator, viewportWidth: number) {
  await expect
    .poll(() =>
      locator.evaluate((element, width) => {
        const rect = element.getBoundingClientRect();
        const htmlElement = element as HTMLElement;
        return (
          rect.left >= -0.5 &&
          rect.right <= width + 0.5 &&
          htmlElement.scrollWidth <= htmlElement.clientWidth + 1 &&
          htmlElement.scrollHeight <= htmlElement.clientHeight + 1
        );
      }, viewportWidth),
    )
    .toBe(true);
}

export async function isStaticNonInteractive(locator: Locator) {
  return locator.evaluate((element) => {
    let node: Element | null = element;
    while (node && node !== document.body) {
      const style = getComputedStyle(node);
      if (style.cursor === "pointer") return false;
      if (node.matches("a[href],button,input,select,textarea,[tabindex]:not([tabindex='-1'])")) {
        return false;
      }
      node = node.parentElement;
    }
    return true;
  });
}

export async function boundingBox(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Expected locator to have a bounding box");
  return box;
}

export async function uniqueDogHrefs(locator: Locator) {
  const hrefs = await locator.evaluateAll((nodes) =>
    nodes
      .map((node) => node.getAttribute("href") ?? "")
      .filter((href) => /^\/caes\/[a-z-]+$/.test(href)),
  );
  return Array.from(new Set(hrefs));
}

export function dogArticle(page: Page, name: string, scope?: Locator) {
  const root = scope ?? page;
  return root.locator("article").filter({ has: page.getByRole("heading", { name, exact: true }) });
}

export async function cardNames(page: Page, scope?: Locator) {
  const root = scope ?? page.locator("main");
  return root
    .locator("article h3")
    .evaluateAll((nodes) => nodes.map((node) => (node.textContent ?? "").trim()));
}

export function carouselCounter(region: Locator) {
  return region.locator('span[aria-live="polite"]').last();
}

export function readStat(page: Page, finalValue: string): Promise<StatReading> {
  return page.evaluate((expected) => {
    const accessibleText = (root: Element) => {
      let output = "";
      const visit = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          output += node.textContent ?? "";
          return;
        }
        if (!(node instanceof Element)) return;
        if (node.getAttribute("aria-hidden") === "true") return;
        if (
          node instanceof HTMLElement &&
          (node.hidden || getComputedStyle(node).display === "none")
        ) {
          return;
        }
        node.childNodes.forEach(visit);
      };
      visit(root);
      return output.trim();
    };
    const paragraphs = Array.from(document.querySelectorAll("main p"));
    const match = paragraphs.find((paragraph) => accessibleText(paragraph) === expected);
    if (!match) return { accessible: null, textContent: null };
    return {
      accessible: accessibleText(match),
      textContent: (match.textContent ?? "").trim(),
    };
  }, finalValue);
}

export async function statFinalValue(page: Page, finalValue: string) {
  const reading = await readStat(page, finalValue);
  return reading.accessible;
}

export async function hasDesktopStickySidebar(page: Page) {
  return page.evaluate(() => {
    const form = document.querySelector('form[role="search"]');
    if (!form) return false;
    let node: Element | null = form.parentElement;
    while (node && node !== document.body) {
      if (getComputedStyle(node).position === "sticky") return true;
      node = node.parentElement;
    }
    return false;
  });
}
