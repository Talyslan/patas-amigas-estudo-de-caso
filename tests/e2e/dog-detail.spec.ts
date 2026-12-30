import { expect, test } from "@playwright/test";
import {
  boundingBox,
  carouselCounter,
  DOG_NAMES,
  DOG_SLUGS,
  SITE_ORIGIN,
  toLocalImagePath,
  uniqueDogHrefs,
} from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const photoPoolAlts = [
  "Cachorro de pelo caramelo e marrom com a boca aberta e a língua de fora, ao ar livre.",
  "Border collie de pelo preto e branco sentado feliz em meio à vegetação.",
  "Cachorro pequeno de pelo branco e castanho, com orelhas erguidas, olhando para a câmera sobre fundo verde desfocado.",
  "Golden retriever de pelo dourado correndo feliz em um campo de grama seca, com a língua de fora.",
  "Retrato de um pastor alemão de pelo escuro olhando para a câmera.",
  "Cachorro idoso de pelo claro descansando com a cabeça apoiada em uma cama, em ambiente interno aconchegante.",
];

const dogFixtures = [
  {
    slug: "bolinha",
    name: "Bolinha",
    breed: "SRD",
    age: "2 anos",
    size: "médio",
    gender: "masculino",
    energy: "alta",
    traits: ["Brincalhão", "Sociável", "Vacinado"],
    description: "Adora correr atrás de bolinhas e se dá bem com crianças e outros cães.",
  },
  {
    slug: "luna",
    name: "Luna",
    breed: "Border Collie mix",
    age: "4 anos",
    size: "médio",
    gender: "feminino",
    energy: "alta",
    traits: ["Inteligente", "Leal", "Castrada"],
    description: "Cheia de energia e muito obediente. Perfeita para famílias ativas.",
  },
  {
    slug: "tofu",
    name: "Tofu",
    breed: "Pinscher",
    age: "1 ano",
    size: "pequeno",
    gender: "masculino",
    energy: "média",
    traits: ["Curioso", "Carinhoso", "Vacinado"],
    description: "Pequeno no tamanho e gigante no coração. Adora colo e passeios curtos.",
  },
  {
    slug: "mel",
    name: "Mel",
    breed: "Golden Retriever mix",
    age: "5 anos",
    size: "grande",
    gender: "feminino",
    energy: "média",
    traits: ["Dócil", "Calma", "Castrada"],
    description: "Companheira tranquila para longas tardes de sol e muitos carinhos.",
  },
  {
    slug: "rex",
    name: "Rex",
    breed: "Pastor Alemão mix",
    age: "3 anos",
    size: "grande",
    gender: "masculino",
    energy: "alta",
    traits: ["Protetor", "Treinado", "Vacinado"],
    description:
      "Muito leal e atento, ideal para quem busca um companheiro fiel para todas as horas.",
  },
  {
    slug: "nina",
    name: "Nina",
    breed: "Poodle",
    age: "6 anos",
    size: "pequeno",
    gender: "feminino",
    energy: "baixa",
    traits: ["Calma", "Manhosa", "Castrada"],
    description: "Uma senhora elegante que só quer um sofá quentinho e muito afeto.",
  },
  {
    slug: "bento",
    name: "Bento",
    breed: "SRD",
    age: "3 anos",
    size: "pequeno",
    gender: "masculino",
    energy: "média",
    traits: ["Alegre", "Companheiro", "Vacinado"],
    description: "Pequeno explorador que adora colo e passeios tranquilos no fim da tarde.",
  },
  {
    slug: "cacau",
    name: "Cacau",
    breed: "Cocker Spaniel mix",
    age: "7 anos",
    size: "médio",
    gender: "feminino",
    energy: "baixa",
    traits: ["Calma", "Carinhosa", "Castrada"],
    description: "Companheira serena que prefere sofás macios a grandes aventuras.",
  },
  {
    slug: "duque",
    name: "Duque",
    breed: "Labrador mix",
    age: "4 anos",
    size: "grande",
    gender: "masculino",
    energy: "média",
    traits: ["Dócil", "Brincalhão", "Vacinado"],
    description: "Um gigante gentil que se dá bem com crianças e adora brincar na água.",
  },
  {
    slug: "frida",
    name: "Frida",
    breed: "Husky mix",
    age: "2 anos",
    size: "médio",
    gender: "feminino",
    energy: "alta",
    traits: ["Energética", "Leal", "Castrada"],
    description: "Precisa de rotina ativa e retribui com muita lealdade e alegria.",
  },
  {
    slug: "pipoca",
    name: "Pipoca",
    breed: "SRD",
    age: "1 ano",
    size: "pequeno",
    gender: "feminino",
    energy: "alta",
    traits: ["Curiosa", "Agitada", "Vacinada"],
    description: "Filhote esperta que transforma qualquer casa em pista de corrida.",
  },
  {
    slug: "trovao",
    name: "Trovão",
    breed: "Fila Brasileiro mix",
    age: "6 anos",
    size: "grande",
    gender: "masculino",
    energy: "baixa",
    traits: ["Tranquilo", "Protetor", "Castrado"],
    description: "Calmo e protetor, perfeito para quem busca um amigo tranquilo para o dia a dia.",
  },
];

test("renders all 12 dog profiles with compact spacing, facts, badges, divider and metadata", async ({
  page,
}) => {
  test.slow();
  for (const [index, dog] of dogFixtures.entries()) {
    const response = await page.goto(`/caes/${dog.slug}`);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(`${dog.name} — Patas Amigas`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      dog.description,
    );

    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { level: 1, name: dog.name, exact: true }),
    ).toBeVisible();
    await expect(main.getByText(dog.breed, { exact: true }).first()).toBeVisible();
    await expect(main.getByText(dog.description, { exact: true })).toBeVisible();
    const firstPhotoAlt = photoPoolAlts[index % photoPoolAlts.length];
    await expect(main.getByAltText(firstPhotoAlt, { exact: true }).first()).toBeVisible();

    const facts = [
      `Idade: ${dog.age}`,
      `Tamanho ${dog.size}`,
      `Sexo ${dog.gender}`,
      `Energia ${dog.energy}`,
    ];
    for (const fact of facts) {
      const badge = main.getByText(fact, { exact: true }).first();
      await expect(badge).toBeVisible();
      expect(await badge.evaluate((element) => getComputedStyle(element).textTransform)).toBe(
        "uppercase",
      );
    }
    for (const trait of dog.traits) {
      await expect(main.getByText(trait, { exact: true }).first()).toBeVisible();
    }

    const dividers = main.locator('hr[aria-hidden="true"]');
    await expect(dividers).toHaveCount(2);
    const dividerBox = await boundingBox(dividers.first());
    expect(dividerBox.width).toBeGreaterThan(100);
    expect(dividerBox.height).toBeGreaterThan(0);

    const topSpacing = await page.evaluate(() => {
      const header = document.querySelector("header");
      const firstMainSection = document.querySelector("main section");
      const firstContent = firstMainSection?.querySelector("div");
      if (!header || !firstContent) return null;
      return {
        headerBottom: header.getBoundingClientRect().bottom,
        contentTop: firstContent.getBoundingClientRect().top,
      };
    });
    expect(topSpacing).not.toBeNull();
    if (!topSpacing) throw new Error("Detail spacing unavailable");
    expect(topSpacing.contentTop - topSpacing.headerBottom).toBeGreaterThanOrEqual(0);
    expect(topSpacing.contentTop - topSpacing.headerBottom).toBeLessThanOrEqual(80);

    const backLink = main.getByRole("link", { name: "Todos os cães", exact: true });
    await expect(backLink).toHaveAttribute("href", "/caes");
  }
});

test("detail gallery exposes four local photos, controls, counter, keyboard and WhatsApp CTA", async ({
  page,
}) => {
  await page.goto("/caes/bolinha");
  await page.waitForLoadState("networkidle");
  const main = page.getByRole("main");

  const gallery = main.getByRole("region", { name: "Fotos de Bolinha", exact: true });
  await expect(gallery).toHaveCount(1);
  await expect(gallery.getByRole("group")).toHaveCount(4);
  const labels = await gallery
    .getByRole("group")
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute("aria-label")));
  expect(labels).toEqual(["1 de 4", "2 de 4", "3 de 4", "4 de 4"]);

  const rawSources = await gallery
    .locator("img")
    .evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLImageElement).getAttribute("src") ?? ""),
    );
  const sources = rawSources.map(toLocalImagePath);
  expect(sources).toHaveLength(4);
  for (const source of sources) {
    expect(source).toMatch(/^\/images\/dogs\/[a-z]+\.webp$/);
  }

  const gradient = await gallery
    .locator("div[aria-hidden='true'], div[aria-hidden='true'] *")
    .evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).backgroundImage));
  expect(gradient.some((value) => value.includes("gradient"))).toBe(true);

  const prev = gallery.getByRole("button", { name: "Anterior — Fotos de Bolinha" });
  const next = gallery.getByRole("button", { name: "Próximo — Fotos de Bolinha" });
  const counter = carouselCounter(gallery);
  await expect(counter).toHaveText("1 / 4");
  await expect(prev).toBeDisabled();
  await expect(next).toBeEnabled();

  await next.scrollIntoViewIfNeeded();
  await next.click();
  await expect(counter).toHaveText("2 / 4");
  await expect(prev).toBeEnabled();

  await gallery.focus();
  await expect(gallery).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(counter).toHaveText("3 / 4");
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText("2 / 4");

  const adoptLink = main.getByRole("link", { name: "Quero adotar", exact: true });
  await expect(adoptLink).toHaveAttribute(
    "href",
    "https://wa.me/550000000000?text=Ol%C3%A1!%20Quero%20adotar%20Bolinha%20da%20Patas%20Amigas.",
  );
  const adoptIcons = await adoptLink.evaluate((node) =>
    Array.from(node.querySelectorAll("svg")).map((svg) => svg.getAttribute("aria-hidden")),
  );
  expect(adoptIcons.length).toBeGreaterThan(0);
  expect(adoptIcons.every((value) => value === "true")).toBe(true);

  const adoptionLink = main.getByRole("link", { name: "Como funciona a adoção", exact: true });
  await expect(adoptionLink).toHaveAttribute("href", "/adocao");
  await adoptionLink.click();
  await expect(page).toHaveURL(`${SITE_ORIGIN}/adocao`);
  await expect(
    page.getByRole("heading", { level: 1, name: "Adotar em três passos simples" }),
  ).toBeVisible();
});

test("related carousel contains the other 11 dogs excluding the current one", async ({ page }) => {
  for (const dog of dogFixtures) {
    await page.goto(`/caes/${dog.slug}`);
    const main = page.getByRole("main");
    await expect(
      main.getByRole("heading", { level: 2, name: "Outros cães para conhecer" }),
    ).toBeVisible();
    const related = main.getByRole("region", { name: "Outros cães para conhecer" });
    await expect(related.locator("article")).toHaveCount(11);
    const hrefs = await uniqueDogHrefs(related.locator('a[href^="/caes/"]'));
    const expectedSlugs = DOG_SLUGS.filter((slug) => slug !== dog.slug);
    expect(hrefs).toEqual(expectedSlugs.map((slug) => `/caes/${slug}`));
    expect(hrefs).not.toContain(`/caes/${dog.slug}`);
    const names = await related
      .locator("article h3")
      .evaluateAll((nodes) => nodes.map((node) => (node.textContent ?? "").trim()));
    expect(names).toEqual(DOG_NAMES.filter((name) => name !== dog.name));
  }
});

test("related carousel lays out five compact cards per row on desktop and two on mobile", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/caes/bolinha");
  await page.waitForLoadState("networkidle");
  const related = page.getByRole("region", { name: "Outros cães para conhecer" });
  await related.scrollIntoViewIfNeeded();

  const measure = async () =>
    related.evaluate((region) => {
      const regionRect = region.getBoundingClientRect();
      const cards = Array.from(region.querySelectorAll("article")).map((article) => {
        const rect = article.getBoundingClientRect();
        return {
          name: (article.querySelector("h3")?.textContent ?? "").trim(),
          left: rect.left,
          right: rect.right,
          top: rect.top,
          width: rect.width,
        };
      });
      const visible = cards.filter(
        (card) => card.left >= regionRect.left - 1 && card.right <= regionRect.right + 1,
      );
      return {
        region: { left: regionRect.left, right: regionRect.right, width: regionRect.width },
        visible,
        all: cards,
      };
    });

  await expect
    .poll(async () => {
      const data = await measure();
      return (
        data.visible.length === 5 &&
        data.visible.every((card) => Math.abs(card.top - data.visible[0].top) <= 1)
      );
    })
    .toBe(true);
  const desktop = await measure();
  expect(desktop.visible).toHaveLength(5);
  for (const card of desktop.visible) {
    expect(Math.abs(card.top - desktop.visible[0].top)).toBeLessThanOrEqual(1);
    expect(card.name.length).toBeGreaterThan(0);
  }
  expect(new Set(desktop.all.map((card) => card.name)).size).toBe(11);

  const controls = related.getByRole("button", { name: "Próximo — Outros cães para conhecer" });
  const counter = carouselCounter(related);
  await expect(carouselCounter(related)).toHaveText("1 / 11");
  await controls.scrollIntoViewIfNeeded();
  await controls.click();
  await expect(counter).toHaveText("2 / 11");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await page.waitForLoadState("networkidle");
  await related.scrollIntoViewIfNeeded();
  await expect
    .poll(async () => {
      const data = await measure();
      return (
        data.visible.length === 2 &&
        data.visible.every((card) => Math.abs(card.top - data.visible[0].top) <= 1)
      );
    })
    .toBe(true);
  const mobile = await measure();
  expect(mobile.visible).toHaveLength(2);
  expect(Math.abs(mobile.visible[0].top - mobile.visible[1].top)).toBeLessThanOrEqual(1);
  expect(mobile.visible[0].name.length).toBeGreaterThan(0);
});

test("unknown dog slug returns the 404 page with corrected metadata", async ({ page }) => {
  const response = await page.goto("/caes/inexistente");
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Cão não encontrado — Patas Amigas");
  await expect(
    page.getByRole("heading", { level: 1, name: "Esta página saiu para passear" }),
  ).toBeVisible();
});
