import { expect, test } from "@playwright/test";
import {
  expectCleanConsole,
  hasNoExternalRequests,
  recordExternalRequests,
  SITE_ORIGIN,
  trackConsole,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

test("lenis smooth scroll is active site-wide without CSS smooth-scroll conflicts", async ({
  page,
}) => {
  const tracker = trackConsole(page);
  const requests = recordExternalRequests(page);

  for (const route of ["/", "/caes", "/caes/bolinha", "/ong", "/adocao"]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveClass(/\blenis\b/);
    const state = await page.evaluate(() => ({
      dataScrollBehavior: document.documentElement.getAttribute("data-scroll-behavior"),
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
      lenisClass: document.documentElement.classList.contains("lenis"),
    }));
    expect(state.lenisClass).toBe(true);
    expect(state.dataScrollBehavior).toBe("smooth");
    expect(state.scrollBehavior).toBe("auto");
  }

  hasNoExternalRequests(requests);
  expectCleanConsole(tracker);
});

test("home and listing hash anchors land below the 72px sticky header", async ({ page }) => {
  const tracker = trackConsole(page);

  await page.goto("/#caes");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const section = document.getElementById("caes");
        const header = document.querySelector("header");
        if (!section || !header) return false;
        const top = section.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;
        return top >= headerBottom - 1 && top <= headerBottom + 48;
      }),
    )
    .toBe(true);

  await page.goto("/caes#caes-resultados");
  await expect(page.locator("html")).toHaveClass(/\blenis\b/);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const results = document.getElementById("caes-resultados");
        const header = document.querySelector("header");
        if (!results || !header) return false;
        const top = results.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;
        return top >= headerBottom - 1 && top <= headerBottom + 48;
      }),
    )
    .toBe(true);

  await page.goto("/caes?porte=pequeno");
  await page
    .getByRole("navigation", { name: "Filtrar por Energia" })
    .getByRole("link", { name: "Média", exact: true })
    .click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno&energia=media#caes-resultados`);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const results = document.getElementById("caes-resultados");
        const header = document.querySelector("header");
        if (!results || !header) return false;
        const top = results.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;
        return top >= headerBottom - 1 && top <= headerBottom + 48;
      }),
    )
    .toBe(true);

  expectCleanConsole(tracker);
});

test("reduced motion disables lenis smoothing while hash anchors still clear the header", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const tracker = trackConsole(page);
  const requests = recordExternalRequests(page);
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const state = await page.evaluate(() => ({
    lenisClass: document.documentElement.classList.contains("lenis"),
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    dataScrollBehavior: document.documentElement.getAttribute("data-scroll-behavior"),
  }));
  expect(state.lenisClass).toBe(false);
  expect(state.scrollBehavior).toBe("auto");
  expect(state.dataScrollBehavior).toBe("smooth");

  await page.goto("/#caes");
  await page.waitForLoadState("networkidle");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const section = document.getElementById("caes");
        const header = document.querySelector("header");
        if (!section || !header) return false;
        const top = section.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;
        return top >= headerBottom - 1 && top <= headerBottom + 48;
      }),
    )
    .toBe(true);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  hasNoExternalRequests(requests);
  expectCleanConsole(tracker);
});
