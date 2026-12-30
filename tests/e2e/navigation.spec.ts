import { expect, test } from "@playwright/test";
import { SITE_ORIGIN } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const primaryRoutes = [
  { href: "/", label: "Início" },
  { href: "/caes", label: "Cães" },
  { href: "/ong", label: "A ONG" },
  { href: "/adocao", label: "Como adotar" },
];

const metadataRoutes = [
  {
    path: "/",
    title: "Patas Amigas — ONG de adoção de cães",
    description:
      "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.",
  },
  {
    path: "/caes",
    title: "Cães para adoção — Patas Amigas",
    description:
      "Cada um tem nome, história e personalidade. Filtre por porte e escolha quem você quer conhecer melhor.",
  },
  {
    path: "/caes/bolinha",
    title: "Bolinha — Patas Amigas",
    description: "Adora correr atrás de bolinhas e se dá bem com crianças e outros cães.",
  },
  {
    path: "/caes/luna",
    title: "Luna — Patas Amigas",
    description: "Cheia de energia e muito obediente. Perfeita para famílias ativas.",
  },
  {
    path: "/caes/tofu",
    title: "Tofu — Patas Amigas",
    description: "Pequeno no tamanho e gigante no coração. Adora colo e passeios curtos.",
  },
  {
    path: "/caes/mel",
    title: "Mel — Patas Amigas",
    description: "Companheira tranquila para longas tardes de sol e muitos carinhos.",
  },
  {
    path: "/caes/rex",
    title: "Rex — Patas Amigas",
    description:
      "Muito leal e atento, ideal para quem busca um companheiro fiel para todas as horas.",
  },
  {
    path: "/caes/nina",
    title: "Nina — Patas Amigas",
    description: "Uma senhora elegante que só quer um sofá quentinho e muito afeto.",
  },
  {
    path: "/caes/bento",
    title: "Bento — Patas Amigas",
    description: "Pequeno explorador que adora colo e passeios tranquilos no fim da tarde.",
  },
  {
    path: "/caes/cacau",
    title: "Cacau — Patas Amigas",
    description: "Companheira serena que prefere sofás macios a grandes aventuras.",
  },
  {
    path: "/caes/duque",
    title: "Duque — Patas Amigas",
    description: "Um gigante gentil que se dá bem com crianças e adora brincar na água.",
  },
  {
    path: "/caes/frida",
    title: "Frida — Patas Amigas",
    description: "Precisa de rotina ativa e retribui com muita lealdade e alegria.",
  },
  {
    path: "/caes/pipoca",
    title: "Pipoca — Patas Amigas",
    description: "Filhote esperta que transforma qualquer casa em pista de corrida.",
  },
  {
    path: "/caes/trovao",
    title: "Trovão — Patas Amigas",
    description: "Calmo e protetor, perfeito para quem busca um amigo tranquilo para o dia a dia.",
  },
  {
    path: "/ong",
    title: "A ONG — Patas Amigas",
    description:
      "A Patas Amigas resgata, reabilita e encontra lares para cães em situação de abandono. Cada adoção acompanhada de perto transforma duas vidas: a do cão e a da família.",
  },
  {
    path: "/adocao",
    title: "Como adotar — Patas Amigas",
    description:
      "Nosso processo é pensado para garantir que o cão e a nova família sejam felizes juntos.",
  },
  {
    path: "/caes/inexistente",
    title: "Cão não encontrado — Patas Amigas",
    description:
      "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.",
  },
  {
    path: "/nao-existe",
    title: "Patas Amigas — ONG de adoção de cães",
    description:
      "Conheça os cães resgatados pela ONG Patas Amigas e encontre o companheiro perfeito para adotar com responsabilidade.",
  },
];

test("header exposes brand, primary navigation, CTA and total links", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  const brand = header.getByRole("link", { name: "Patas Amigas", exact: true });
  await expect(brand).toBeVisible();
  await expect(brand).toHaveAttribute("href", "/");

  const nav = header.getByRole("navigation", { name: "Navegação principal" });
  await expect(nav).toBeVisible();
  const links = await nav.getByRole("link").evaluateAll((nodes) =>
    nodes.map((node) => ({
      label: (node.textContent ?? "").trim(),
      href: node.getAttribute("href") ?? "",
    })),
  );
  expect(links).toEqual(primaryRoutes);

  const cta = header.getByRole("link", { name: "Adotar agora", exact: true });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute("href", "/caes");
  await expect(header.getByRole("link")).toHaveCount(6);
  await expect(header.getByRole("button", { name: "Abrir menu" })).toBeHidden();
});

test("aria-current follows the active route", async ({ page }) => {
  const cases = [
    { path: "/", active: "Início" },
    { path: "/caes", active: "Cães" },
    { path: "/ong", active: "A ONG" },
    { path: "/adocao", active: "Como adotar" },
    { path: "/caes/bolinha", active: "Cães" },
  ];

  for (const entry of cases) {
    await page.goto(entry.path);
    const nav = page.getByRole("navigation", { name: "Navegação principal" });
    const states = await nav.getByRole("link").evaluateAll((nodes) =>
      nodes.map((node) => ({
        label: (node.textContent ?? "").trim(),
        current: node.getAttribute("aria-current"),
      })),
    );
    expect(states).toEqual(
      primaryRoutes.map((route) => ({
        label: route.label,
        current: route.label === entry.active ? "page" : null,
      })),
    );
  }
});

test("home calls to action point to real routes and external WhatsApp", async ({ page }) => {
  await page.goto("/");
  const main = page.getByRole("main");

  const heroPrimary = main.getByRole("link", { name: "Ver cães para adoção", exact: true });
  await expect(heroPrimary).toHaveCount(1);
  await expect(heroPrimary).toHaveAttribute("href", "/caes");

  const ngoLinks = main.getByRole("link", { name: "Conhecer a ONG", exact: true });
  await expect(ngoLinks).toHaveCount(2);
  const ngoHrefs = await ngoLinks.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href")),
  );
  expect(ngoHrefs).toEqual(["/ong", "/ong"]);

  const allDogs = main.getByRole("link", { name: "Ver todos os cães", exact: true });
  await expect(allDogs).toHaveAttribute("href", "/caes");

  const adoptionLinks = main.getByRole("link", { name: "Como adotar", exact: true });
  await expect(adoptionLinks).toHaveCount(2);
  const adoptionHrefs = await adoptionLinks.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href")),
  );
  expect(adoptionHrefs).toEqual(["/adocao", "/adocao"]);

  const homeCta = main.getByRole("link", { name: "Quero adotar um cão", exact: true });
  await expect(homeCta).toHaveAttribute("href", /^https:\/\/wa\.me\/550000000000\?text=/);
  await expect(homeCta).toHaveAttribute("target", "_blank");
  await expect(homeCta).toHaveAttribute("rel", /noopener/);

  await heroPrimary.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);

  await page.goto("/");
  await main.getByRole("link", { name: "Conhecer a ONG", exact: true }).first().click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/ong`);
});

test("section anchors exist, clear the sticky header and avoid hash navigation links", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of ["caes", "ong", "adocao"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }

  const headerBottom = await page
    .getByRole("banner")
    .evaluate((element) => element.getBoundingClientRect().bottom);
  expect(headerBottom).toBeGreaterThanOrEqual(72);
  expect(headerBottom).toBeLessThanOrEqual(73);

  await page.goto("/#caes");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const section = document.getElementById("caes");
        const header = document.querySelector("header");
        if (!section || !header) return false;
        const sectionTop = section.getBoundingClientRect().top;
        const headerBottom = header.getBoundingClientRect().bottom;
        return sectionTop >= headerBottom - 1 && sectionTop <= headerBottom + 80;
      }),
    )
    .toBe(true);

  const nav = page.getByRole("navigation", { name: "Navegação principal" });
  const navHrefs = await nav
    .getByRole("link")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
  for (const href of navHrefs) {
    expect(href.startsWith("/")).toBe(true);
    expect(href).not.toContain("#");
  }

  const footerNav = page.getByRole("navigation", { name: "Navegação do rodapé — Explorar" });
  const footerHrefs = await footerNav
    .getByRole("link")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href") ?? ""));
  for (const href of footerHrefs) {
    expect(href.startsWith("/")).toBe(true);
    expect(href).not.toContain("#");
  }
});

test("dog detail back link returns to the listing", async ({ page }) => {
  await page.goto("/caes/tofu");
  const backLink = page.getByRole("main").getByRole("link", { name: "Todos os cães", exact: true });
  await expect(backLink).toBeVisible();
  await expect(backLink).toHaveAttribute("href", "/caes");
  await backLink.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/caes`);
  await expect(page.getByRole("heading", { level: 1, name: "Conheça nossos cães" })).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(12);
});

test("metadata matches each route", async ({ page }) => {
  for (const route of metadataRoutes) {
    await page.goto(route.path);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      route.description,
    );
  }
});
