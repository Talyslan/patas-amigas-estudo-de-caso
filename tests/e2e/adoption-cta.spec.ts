import { expect, test, type Locator } from "@playwright/test";
import {
  DOG_NAMES,
  dogArticle,
  expectNoDialog,
  hasNoExternalRequests,
  recordExternalRequests,
  WHATSAPP_NUMBER,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

function expectedMessage(name?: string) {
  return name
    ? `Olá! Quero adotar ${name} da Patas Amigas.`
    : "Olá! Quero adotar um cão da Patas Amigas.";
}

async function expectWhatsAppLink(link: Locator, message: string) {
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toBeTruthy();
  const url = new URL(href ?? "");
  expect(url.origin).toBe("https://wa.me");
  expect(url.pathname).toBe(`/${WHATSAPP_NUMBER}`);
  expect(url.searchParams.get("text")).toBe(message);
  await expect(link).toHaveAttribute("target", "_blank");
  const rel = (await link.getAttribute("rel")) ?? "";
  expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
  const iconState = await link.evaluate((node) => {
    const svgs = Array.from(node.querySelectorAll("svg"));
    return {
      count: svgs.length,
      hidden: svgs.every(
        (svg) =>
          svg.getAttribute("aria-hidden") === "true" ||
          Boolean(svg.closest('[aria-hidden="true"]')),
      ),
    };
  });
  expect(iconState.count).toBeGreaterThan(0);
  expect(iconState.hidden).toBe(true);
}

test("listing cards expose per-dog WhatsApp CTAs without network requests before click", async ({
  page,
}) => {
  const requests = recordExternalRequests(page);
  await page.goto("/caes");
  await page.waitForLoadState("networkidle");
  await expectNoDialog(page);

  const names = ["Bolinha", "Luna", "Tofu", "Mel", "Rex", "Nina"];
  for (const name of names) {
    const card = dogArticle(page, name);
    const links = card.getByRole("link", { name: `Adotar ${name}`, exact: true });
    await expect(links).toHaveCount(1);
    await expectWhatsAppLink(links, expectedMessage(name));
  }
  await expect(page.locator('a[href*="adotar="]')).toHaveCount(0);
  hasNoExternalRequests(requests);
});

test("detail and home final CTAs use WhatsApp messages and invalid adoption links are absent", async ({
  page,
}) => {
  const requests = recordExternalRequests(page);
  await page.goto("/caes/rex");
  await page.waitForLoadState("networkidle");
  await expectNoDialog(page);
  const detailMain = page.getByRole("main");
  const detailAdopt = detailMain.getByRole("link", { name: "Quero adotar", exact: true });
  await expect(detailAdopt).toHaveCount(1);
  await expectWhatsAppLink(detailAdopt, expectedMessage("Rex"));
  await expect(detailMain.locator('a[href*="adotar="]')).toHaveCount(0);

  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expectNoDialog(page);
  const homeFinal = page.getByRole("main").getByRole("link", {
    name: "Quero adotar um cão",
    exact: true,
  });
  await expect(homeFinal).toHaveCount(1);
  await expectWhatsAppLink(homeFinal, expectedMessage());
  await expect(page.locator('a[href*="adotar="]')).toHaveCount(0);

  const galleryWhatsApp = page.locator('#caes a[href^="https://wa.me/"]');
  await expect(galleryWhatsApp).toHaveCount(DOG_NAMES.length);
  const messages = await galleryWhatsApp.evaluateAll((nodes) =>
    nodes.map((node) => {
      const href = node.getAttribute("href") ?? "";
      return new URL(href).searchParams.get("text");
    }),
  );
  expect(messages).toEqual(DOG_NAMES.map((name) => expectedMessage(name)));
  hasNoExternalRequests(requests);
});

test("no route renders an adoption dialog or adoption query links", async ({ page }) => {
  for (const route of ["/", "/caes", "/caes/bolinha", "/ong", "/adocao"]) {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    await expectNoDialog(page);
    const adoptionLinks = await page
      .locator("a[href]")
      .evaluateAll((nodes) =>
        nodes
          .map((node) => node.getAttribute("href") ?? "")
          .filter((href) => href.startsWith("/caes") && href.includes("adotar=")),
      );
    expect(adoptionLinks, `Found adoption query links on ${route}`).toEqual([]);
  }
});
