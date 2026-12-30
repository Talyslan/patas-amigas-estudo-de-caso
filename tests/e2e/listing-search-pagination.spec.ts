import { expect, test } from "@playwright/test";
import { cardNames, expectNoDialog, SITE_ORIGIN } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const ALL_NAMES = [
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
];

test("search form is accessible, accent and case insensitive and preserves filters", async ({
  page,
}) => {
  await page.goto("/caes");
  const search = page.getByRole("search", { name: "Buscar cães" });
  const input = search.getByRole("searchbox", { name: "Buscar cães" });
  await expect(input).toBeVisible();
  await expect(input).toHaveAttribute("placeholder", "Nome ou raça");
  await expect(search.getByRole("button", { name: "Buscar", exact: true })).toBeVisible();

  await input.fill("trovao");
  await search.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=trovao#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Trovão"]);
  await expect(page.getByRole("status")).toHaveText("1 cão encontrado");
  await expect(page.getByRole("link", { name: "Limpar busca", exact: true })).toHaveAttribute(
    "href",
    "/caes#caes-resultados",
  );

  await page.goto("/caes?q=TROV%C3%83O");
  expect(await cardNames(page)).toEqual(["Trovão"]);
  await expect(search.getByRole("searchbox", { name: "Buscar cães" })).toHaveValue("TROVÃO");
  expect(new URL(page.url()).searchParams.get("q")).toBe("TROVÃO");

  await page.goto("/caes?porte=pequeno");
  await search.getByRole("searchbox", { name: "Buscar cães" }).fill("tofu");
  await search.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=tofu&porte=pequeno#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Tofu"]);
  await expect(page.getByRole("status")).toHaveText("1 cão encontrado");
  await expect(
    page
      .getByRole("navigation", { name: "Filtrar por Tamanho" })
      .getByRole("link", { name: "Pequeno", exact: true }),
  ).toHaveAttribute("aria-current", "true");

  await page.goto("/caes?q=a&pagina=2");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=a`);
  await search.getByRole("searchbox", { name: "Buscar cães" }).fill("trovao");
  await search.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=trovao#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Trovão"]);

  await page.goto("/caes?q=tofu&porte=pequeno");
  const clearSearch = page.getByRole("link", { name: "Limpar busca", exact: true });
  await expect(clearSearch).toHaveAttribute("href", "/caes?porte=pequeno#caes-resultados");
  await clearSearch.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno#caes-resultados`);
  expect(await cardNames(page)).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);
});

test("search without matches shows the empty state and clear search resets q", async ({ page }) => {
  await page.goto("/caes");
  const search = page.getByRole("search", { name: "Buscar cães" });
  await search.getByRole("searchbox", { name: "Buscar cães" }).fill("inexistente");
  await search.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=inexistente#caes-resultados`);
  await expect(page.getByRole("status")).toHaveText("0 cães encontrados");
  await expect(
    page.getByRole("heading", { level: 3, name: "Nenhum cão encontrado", exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Limpar busca", exact: true }).click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes#caes-resultados`);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
});

test("listing shows all twelve dogs on one page and keeps pagination visible", async ({
  page,
}) => {
  await page.goto("/caes");
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
  expect(await cardNames(page)).toEqual(ALL_NAMES);
  await expect(page.locator("main article")).toHaveCount(12);
  const pagination = page.getByRole("navigation", { name: "Paginação" });
  await expect(pagination).toBeVisible();
  const pageOne = pagination.getByRole("link", { name: "1", exact: true });
  await expect(pageOne).toHaveAttribute("aria-current", "page");
  await expect(pageOne).toHaveAttribute("href", "/caes#caes-resultados");

  await page.goto("/caes?porte=pequeno");
  expect(await cardNames(page)).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);
  await expect(page.getByRole("navigation", { name: "Paginação" })).toBeVisible();
});

test("out-of-range pages redirect to the canonical listing and preserve filters", async ({
  page,
}) => {
  await page.goto("/caes?pagina=2");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
  expect(await cardNames(page)).toEqual(ALL_NAMES);

  await page.goto("/caes?pagina=99");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
  expect(await cardNames(page)).toEqual(ALL_NAMES);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");

  await page.goto("/caes?porte=pequeno&pagina=99");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?porte=pequeno`);
  expect(await cardNames(page)).toEqual(["Tofu", "Nina", "Bento", "Pipoca"]);

  await page.goto("/caes?q=trovao&pagina=99");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=trovao`);
  expect(await cardNames(page)).toEqual(["Trovão"]);

  await page.goto("/caes?q=a&pagina=99");
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes?q=a`);
  await expect(page.getByRole("status")).toHaveText("12 cães encontrados");
  expect(await cardNames(page)).toEqual(ALL_NAMES);
});

test("redirects duplicate, empty, invalid page and wrong-order query strings canonically", async ({
  page,
}) => {
  const cases = [
    { from: "/caes?pagina=1", to: "/caes" },
    { from: "/caes?pagina=2", to: "/caes" },
    { from: "/caes?pagina=abc", to: "/caes" },
    { from: "/caes?pagina=0", to: "/caes" },
    { from: "/caes?pagina=-1", to: "/caes" },
    { from: "/caes?pagina=01", to: "/caes" },
    { from: "/caes?pagina=", to: "/caes" },
    { from: "/caes?porte=pequeno&porte=grande", to: "/caes" },
    { from: "/caes?q=trovao&q=tofu", to: "/caes" },
    { from: "/caes?q=", to: "/caes" },
    { from: "/caes?porte=", to: "/caes" },
    { from: "/caes?pagina=2&favoritos=1", to: "/caes?favoritos=1" },
    { from: "/caes?pagina=2&q=a", to: "/caes?q=a" },
    { from: "/caes?porte=pequeno&q=tofu", to: "/caes?q=tofu&porte=pequeno" },
    {
      from: "/caes?pagina=2&favoritos=1&sexo=femea&energia=alta&porte=pequeno&q=a",
      to: "/caes?q=a&porte=pequeno&energia=alta&sexo=femea&favoritos=1",
    },
  ];

  for (const entry of cases) {
    await page.goto(entry.from);
    await expect(page).toHaveURL(`${SITE_ORIGIN}${entry.to}`);
    await expectNoDialog(page);
  }
});
