import { expect, test } from "@playwright/test";
import { boundingBox, hasNoExternalRequests, recordExternalRequests, SITE_ORIGIN } from "./helpers";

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

const address = "Rua dos Bichos, 123 — São Paulo, SP";
const hours = "Visitas com agendamento";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

test("location band appears once immediately above the footer on every route", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route);
    const state = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll("h2")).filter(
        (node) => (node.textContent ?? "").trim() === "Onde estamos",
      );
      const heading = headings[0];
      const section = heading?.closest("section");
      const footer = document.querySelector("footer");
      if (headings.length !== 1 || !section || !footer) {
        return { count: headings.length, aboveFooter: false, gap: null, inFooter: null };
      }
      const sectionRect = section.getBoundingClientRect();
      const footerRect = footer.getBoundingClientRect();
      return {
        count: headings.length,
        inFooter: Boolean(section.closest("footer")),
        aboveFooter: footer.previousElementSibling === section,
        gap: footerRect.top - sectionRect.bottom,
      };
    });
    expect(state.count, `Location band count on ${route}`).toBe(1);
    expect(state.inFooter, `Location band inside footer on ${route}`).toBe(false);
    expect(state.aboveFooter, `Location band not immediately above footer on ${route}`).toBe(true);
    expect(Math.abs(state.gap ?? 99), `Gap before footer on ${route}`).toBeLessThanOrEqual(1);

    const section = page
      .getByRole("heading", { level: 2, name: "Onde estamos", exact: true })
      .locator("xpath=ancestor::section");
    const addressText = section.getByText(address, { exact: true });
    await expect(addressText).toBeVisible();
    expect(await addressText.evaluate((node) => Boolean(node.closest("a")))).toBe(false);
    const hoursText = section.getByText(hours, { exact: true });
    await expect(hoursText).toBeVisible();
    expect(await hoursText.evaluate((node) => Boolean(node.closest("a")))).toBe(false);
  }
});

test("location band uses a local decorative map canvas and safe external Maps link", async ({
  page,
}) => {
  await page.goto("/");
  const section = page
    .getByRole("heading", { level: 2, name: "Onde estamos", exact: true })
    .locator("xpath=ancestor::section");

  await expect(section.locator("iframe")).toHaveCount(0);
  await expect(section.locator("img")).toHaveCount(0);
  await expect(section.locator("script[src], link[href]")).toHaveCount(0);

  const mapState = await section.evaluate((element) => {
    const map = element.querySelector('div[aria-hidden="true"]');
    if (!map) return null;
    const svg = map.querySelector("svg");
    const mapRect = map.getBoundingClientRect();
    return {
      tag: map.tagName,
      tabIndex: map.getAttribute("tabindex"),
      cursor: getComputedStyle(map).cursor,
      width: mapRect.width,
      height: mapRect.height,
      svgAriaHidden: svg?.getAttribute("aria-hidden") ?? null,
      svgFocusable: svg?.getAttribute("focusable") ?? null,
      svgPointerEvents: svg ? getComputedStyle(svg).pointerEvents : null,
      svgHasSource: Boolean(svg?.querySelector("image, use[href], img")),
      tileUrls: Array.from(map.querySelectorAll("[src], [href]"))
        .map((node) => node.getAttribute("src") ?? node.getAttribute("href") ?? "")
        .filter((value) => value.length > 0),
      label: (map.textContent ?? "").trim(),
    };
  });
  expect(mapState).not.toBeNull();
  if (!mapState) throw new Error("Map canvas unavailable");
  expect(mapState.tag).toBe("DIV");
  expect(mapState.tabIndex).toBeNull();
  expect(mapState.cursor).toBe("default");
  expect(mapState.width).toBeGreaterThan(100);
  expect(mapState.height).toBeGreaterThan(100);
  expect(mapState.svgAriaHidden).toBe("true");
  expect(mapState.svgFocusable).toBe("false");
  expect(mapState.svgPointerEvents).toBe("none");
  expect(mapState.svgHasSource).toBe(false);
  expect(mapState.tileUrls).toEqual([]);
  expect(mapState.label).toBe("");

  const mapsLink = section.getByRole("link", {
    name: "Abrir no Google Maps (abre em nova aba)",
    exact: true,
  });
  await expect(mapsLink).toBeVisible();
  await expect(mapsLink).toHaveAttribute("href", mapsUrl);
  await expect(mapsLink).toHaveAttribute("target", "_blank");
  const rel = (await mapsLink.getAttribute("rel")) ?? "";
  expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
  const linkState = await mapsLink.evaluate((node) => {
    const svgs = Array.from(node.querySelectorAll("svg"));
    return {
      iconsHidden:
        svgs.length > 0 && svgs.every((svg) => svg.getAttribute("aria-hidden") === "true"),
      text: (node.textContent ?? "").trim(),
    };
  });
  expect(linkState.iconsHidden).toBe(true);
  expect(linkState.text).toBe("Abrir no Google Maps");
  const linkBox = await boundingBox(mapsLink);
  expect(linkBox.width).toBeGreaterThan(0);
  expect(linkBox.height).toBeGreaterThan(0);
});

test("location and footer make no external requests and declare no preconnect hints", async ({
  page,
}) => {
  const requests = recordExternalRequests(page);
  for (const route of routes) {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await page.waitForLoadState("networkidle");
    const hintCount = await page
      .locator('link[rel="preconnect"], link[rel="dns-prefetch"]')
      .count();
    expect(hintCount, `External hints on ${route}`).toBe(0);
    const externalAssetCount = await page
      .locator('link[href^="http"], script[src^="http"], img[src^="http"]')
      .count();
    expect(externalAssetCount, `External assets on ${route}`).toBe(0);
  }
  const origin = new URL(SITE_ORIGIN).origin;
  expect(origin).toBe("http://localhost:3000");
  hasNoExternalRequests(requests);
});
