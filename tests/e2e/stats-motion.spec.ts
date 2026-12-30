import { expect, test } from "@playwright/test";
import {
  expectCleanConsole,
  hasNoExternalRequests,
  readStat,
  recordExternalRequests,
  SITE_ORIGIN,
  STAT_ENTRIES,
  trackConsole,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

async function readAllStats(page: Parameters<typeof readStat>[0]) {
  return Promise.all(STAT_ENTRIES.map((stat) => readStat(page, stat.value)));
}

test("home and ong stats animate from zero with exact accessible final text", async ({ page }) => {
  for (const route of ["/", "/ong"]) {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    const initial = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(initial[index].accessible).toBe(stat.value);
      expect(initial[index].textContent).toBe(stat.value);
    }

    await page
      .getByRole("main")
      .getByText(STAT_ENTRIES[0].label, { exact: true })
      .scrollIntoViewIfNeeded();
    await expect
      .poll(
        async () => {
          const readings = await readAllStats(page);
          return readings.some(
            (reading, index) =>
              reading.accessible === STAT_ENTRIES[index].value &&
              reading.textContent !== STAT_ENTRIES[index].value,
          );
        },
        { timeout: 5000 },
      )
      .toBe(true);

    const during = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(during[index].accessible, `Accessible stat during animation on ${route}`).toBe(
        stat.value,
      );
    }
    expect(during.some((reading, index) => reading.textContent !== STAT_ENTRIES[index].value)).toBe(
      true,
    );

    await expect
      .poll(
        async () => {
          const readings = await readAllStats(page);
          return readings.every(
            (reading, index) =>
              reading.accessible === STAT_ENTRIES[index].value &&
              reading.textContent === STAT_ENTRIES[index].value,
          );
        },
        { timeout: 5000 },
      )
      .toBe(true);
    const settled = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(settled[index].accessible).toBe(stat.value);
      expect(settled[index].textContent).toBe(stat.value);
    }
  }
});

test("reduced motion shows final stats immediately without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["/", "/ong"]) {
    await page.goto(route);
    await page
      .getByRole("main")
      .getByText(STAT_ENTRIES[0].label, { exact: true })
      .scrollIntoViewIfNeeded();
    const immediate = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(immediate[index].accessible).toBe(stat.value);
      expect(immediate[index].textContent).toBe(stat.value);
    }
    await page.waitForTimeout(300);
    const later = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(later[index].accessible).toBe(stat.value);
      expect(later[index].textContent).toBe(stat.value);
    }
  }
});

test("missing IntersectionObserver falls back to final accessible stats immediately", async ({
  page,
}) => {
  const tracker = trackConsole(page);
  const requests = recordExternalRequests(page);
  await page.goto("/ong");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    delete (window as unknown as Record<string, unknown>).IntersectionObserver;
  });
  expect(await page.evaluate(() => typeof IntersectionObserver)).toBe("undefined");

  for (const target of [
    { route: "/", link: "Início" },
    { route: "/ong", link: "A ONG" },
  ]) {
    await page.getByRole("banner").getByRole("link", { name: target.link, exact: true }).click();
    await expect(page).toHaveURL(`${SITE_ORIGIN}${target.route}`);
    await expect(page.getByRole("main")).toBeVisible();
    expect(await page.evaluate(() => typeof IntersectionObserver)).toBe("undefined");
    await page
      .getByRole("main")
      .getByText(STAT_ENTRIES[0].label, { exact: true })
      .scrollIntoViewIfNeeded();
    const readings = await readAllStats(page);
    for (const [index, stat] of STAT_ENTRIES.entries()) {
      expect(readings[index].accessible, `Accessible stat on ${target.route}`).toBe(stat.value);
      expect(readings[index].textContent, `Visible stat on ${target.route}`).toBe(stat.value);
    }
  }
  hasNoExternalRequests(requests);
  expectCleanConsole(tracker);
});
