import { expect, test } from "@playwright/test";
import {
  expectFitsWithinViewportWidth,
  expectNoOverflow,
  groupBoxesByRow,
  openMobilePanel,
} from "./helpers";

const viewports = [
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
  { width: 375, height: 812 },
  { width: 320, height: 640 },
];

const routes = [
  "/",
  "/caes",
  "/caes?pagina=2",
  "/caes/bolinha",
  "/caes/trovao",
  "/ong",
  "/adocao",
  "/caes/inexistente",
  "/nao-existe",
];

for (const viewport of viewports) {
  test(`no horizontal overflow at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const route of routes) {
      await page.goto(route);
      await expectNoOverflow(page);
      await page.evaluate(() =>
        window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
      );
      await expectNoOverflow(page);
    }
  });
}

test("content containers stay within the global max width at 1440", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/caes", "/caes/bolinha", "/ong", "/adocao"]) {
    await page.goto(route);
    const containers = await page.evaluate(() =>
      Array.from(document.querySelectorAll("main div"))
        .filter((node) => {
          const style = getComputedStyle(node);
          return style.maxWidth !== "none" && node.getBoundingClientRect().width > 0;
        })
        .map((node) => ({
          width: node.getBoundingClientRect().width,
          maxWidth: Number.parseFloat(getComputedStyle(node).maxWidth),
        })),
    );
    expect(containers.length).toBeGreaterThan(0);
    for (const container of containers) {
      expect(container.maxWidth).toBe(1600);
      expect(container.width).toBeLessThanOrEqual(container.maxWidth + 1);
    }
    expect(containers.length).toBeGreaterThan(0);
  }
});

test("desktop hero heading, description and CTAs fit the 1440x900 viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const main = page.getByRole("main");
  const locators = [
    main.getByRole("heading", { level: 1 }),
    main.getByText(
      "Conheça os cães resgatados pela nossa ONG, descubra a história de cada um e encontre o companheiro perfeito para a sua família.",
      { exact: true },
    ),
    main.getByRole("link", { name: "Ver cães para adoção", exact: true }),
    main.getByRole("link", { name: "Conhecer a ONG", exact: true }).first(),
  ];

  await expect
    .poll(async () => {
      const results = await Promise.all(
        locators.map((locator) =>
          locator.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            const htmlElement = element as HTMLElement;
            return (
              rect.left >= -0.5 &&
              rect.top >= -0.5 &&
              rect.right <= window.innerWidth + 0.5 &&
              rect.bottom <= window.innerHeight + 0.5 &&
              htmlElement.scrollWidth <= htmlElement.clientWidth + 1
            );
          }),
        ),
      );
      return results.every(Boolean);
    })
    .toBe(true);
});

test("mobile hero, final CTA and location links fit without clipping at 390 and 320", async ({
  page,
}) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 320, height: 640 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const main = page.getByRole("main");
    const footer = page.getByRole("contentinfo");
    const locationLink = page.getByRole("link", {
      name: "Abrir no Google Maps (abre em nova aba)",
      exact: true,
    });
    const links = [
      main.getByRole("link", { name: "Ver cães para adoção", exact: true }),
      main.getByRole("link", { name: "Conhecer a ONG", exact: true }).first(),
      main.getByRole("link", { name: "Quero adotar um cão", exact: true }),
      main.getByRole("link", { name: "Como adotar", exact: true }).last(),
      locationLink,
    ];
    for (const link of links) {
      await expectFitsWithinViewportWidth(link, viewport.width);
    }
    await expect(footer.getByRole("link", { name: "Como adotar", exact: true })).toBeVisible();
    await expectNoOverflow(page);
  }
});

test("footer column grid matches each breakpoint", async ({ page }) => {
  const cases = [
    { width: 1440, height: 900, columns: 3 },
    { width: 1280, height: 800, columns: 3 },
    { width: 768, height: 1024, columns: 2 },
    { width: 640, height: 900, columns: 2 },
    { width: 390, height: 844, columns: 1 },
    { width: 320, height: 640, columns: 1 },
  ];

  for (const entry of cases) {
    await page.setViewportSize({ width: entry.width, height: entry.height });
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    const expectedRows: number[] = [];
    let remaining = 5;
    while (remaining > 0) {
      const count = Math.min(entry.columns, remaining);
      expectedRows.push(count);
      remaining -= count;
    }
    await expect
      .poll(async () => {
        const boxes = await footer.getByRole("heading", { level: 3 }).evaluateAll((nodes) =>
          nodes.map((node) => {
            const rect = node.getBoundingClientRect();
            return { x: rect.x, y: rect.y };
          }),
        );
        return groupBoxesByRow(boxes).join(",");
      })
      .toBe(expectedRows.join(","));
  }
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 375, height: 812 },
  { width: 320, height: 640 },
]) {
  test(`mobile menu fits ${viewport.width}x${viewport.height} without horizontal overflow`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const { panel } = await openMobilePanel(page);

    const layout = await panel.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      const links = Array.from(element.querySelectorAll("a")).map((link) => {
        const linkRect = link.getBoundingClientRect();
        return { left: linkRect.left, right: linkRect.right };
      });
      return {
        rect: { x: rect.x, y: rect.y, right: rect.right, bottom: rect.bottom },
        links,
        scrollWidth: (element as HTMLElement).scrollWidth,
        clientWidth: (element as HTMLElement).clientWidth,
      };
    });
    expect(layout.rect.x).toBeGreaterThanOrEqual(0);
    expect(layout.rect.y).toBeGreaterThanOrEqual(0);
    expect(layout.rect.right).toBeLessThanOrEqual(viewport.width + 0.5);
    expect(layout.rect.bottom).toBeLessThanOrEqual(viewport.height + 0.5);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 1);
    for (const link of layout.links) {
      expect(link.left).toBeGreaterThanOrEqual(layout.rect.x - 0.5);
      expect(link.right).toBeLessThanOrEqual(layout.rect.right + 0.5);
    }
    await expectNoOverflow(page);
  });
}
