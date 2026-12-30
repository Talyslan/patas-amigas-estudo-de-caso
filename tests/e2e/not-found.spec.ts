import { expect, test } from "@playwright/test";
import { expectNoDialog, SITE_ORIGIN } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const notFoundRoutes = ["/caes/inexistente", "/nao-existe"];

for (const route of notFoundRoutes) {
  test(`404 page at ${route} renders a single complete page and recovers to the listing`, async ({
    page,
  }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
    await expectNoDialog(page);

    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { level: 1, name: "Esta página saiu para passear" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Onde estamos", exact: true }),
    ).toHaveCount(1);
    if (route === "/caes/inexistente") {
      await expect(page).toHaveTitle("Cão não encontrado — Patas Amigas");
    } else {
      await expect(page).toHaveTitle("Patas Amigas — ONG de adoção de cães");
    }

    const duplicates = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll("[id]")).map((node) => node.id);
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicates).toEqual([]);
    await expect(
      page.getByText("Rua dos Bichos, 123 — São Paulo, SP", { exact: true }),
    ).toBeVisible();

    const main = page.getByRole("main");
    const homeLink = main.getByRole("link", { name: "Voltar ao início", exact: true });
    const dogsLink = main.getByRole("link", { name: "Ver cães para adoção", exact: true });
    await expect(homeLink).toHaveAttribute("href", "/");
    await expect(dogsLink).toHaveAttribute("href", "/caes");

    await dogsLink.click();
    await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
    await expect(
      page.getByRole("heading", { level: 1, name: "Conheça nossos cães" }),
    ).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(12);
    await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
  });
}

test("404 page returns home from the primary action", async ({ page }) => {
  await page.goto("/nao-existe");
  await page.getByRole("main").getByRole("link", { name: "Voltar ao início", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/`);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Um novo melhor amigo está esperando por você",
    }),
  ).toBeVisible();
});
