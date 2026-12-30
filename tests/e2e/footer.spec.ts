import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 1280, height: 800 } });

test("renders a compact dark footer without images or CTA band", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
  const footer = page.getByRole("contentinfo");

  await expect(footer.locator("img")).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Ver cães", exact: true })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Como adotar", exact: true })).toHaveCount(1);
  await expect(
    footer.getByText("Rua dos Bichos, 123 — São Paulo, SP", { exact: true }),
  ).toHaveCount(0);
  await expect(footer.getByRole("heading", { name: "Localização", exact: true })).toHaveCount(0);

  const headline = footer.getByRole("heading", { level: 2 });
  await expect(headline).toHaveCount(1);
  await expect(headline).toHaveText("Cada adoção transforma duas vidas.");
  await expect(
    footer.getByText("Patas Amigas — todo cão merece um lar cheio de amor.", { exact: true }),
  ).toBeVisible();

  const columnHeadings = footer.getByRole("heading", { level: 3 });
  await expect(columnHeadings).toHaveCount(5);
  const titles = await columnHeadings.evaluateAll((nodes) =>
    nodes.map((node) => (node.textContent ?? "").trim()),
  );
  expect(titles).toEqual(["Explorar", "Contato", "Redes sociais", "Horários", "Compromisso"]);
  const background = await footer.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(background).toBe("rgb(23, 17, 15)");
  await expect(footer.getByText("Feito com", { exact: true })).toBeVisible();
  await expect(footer.getByText("para quem adota", { exact: true })).toBeVisible();
  await expect(footer.getByText("© 2026 Patas Amigas", { exact: true })).toBeVisible();
  await expect(
    footer.getByText(
      "Projeto de estudo — não é real. Estudo de caso inspirado em https://www.patasamigas.org.br/.",
      { exact: true },
    ),
  ).toBeVisible();
});

test("exposes navigation, contact, socials, hours, commitment and credit links", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");

  const nav = footer.getByRole("navigation", { name: "Navegação do rodapé — Explorar" });
  await expect(nav).toBeVisible();
  const navLinks = await nav.getByRole("link").evaluateAll((nodes) =>
    nodes.map((node) => ({
      label: (node.textContent ?? "").trim(),
      href: node.getAttribute("href") ?? "",
    })),
  );
  expect(navLinks).toEqual([
    { label: "Início", href: "/" },
    { label: "Cães", href: "/caes" },
    { label: "A ONG", href: "/ong" },
    { label: "Como adotar", href: "/adocao" },
  ]);
  for (const link of navLinks) {
    expect(link.href).not.toContain("#");
  }

  const emailLink = footer.getByRole("link", {
    name: "contato@patasamigas.example",
    exact: true,
  });
  await expect(emailLink).toHaveAttribute("href", "mailto:contato@patasamigas.example");
  const phoneLink = footer.getByRole("link", { name: "(00) 00000-0000", exact: true });
  await expect(phoneLink).toHaveAttribute("href", "tel:+550000000000");

  const hours = footer.getByText("Visitas com agendamento", { exact: true });
  await expect(hours).toBeVisible();
  expect(await hours.evaluate((node) => Boolean(node.closest("a")))).toBe(false);

  const commitmentBadge = footer.getByText("Adoção responsável", { exact: true });
  await expect(commitmentBadge).toBeVisible();
  const badgeState = await commitmentBadge.evaluate((node) => ({
    background: getComputedStyle(node).backgroundColor,
    padding: getComputedStyle(node).padding,
    icons: Array.from(node.querySelectorAll("svg")).map((svg) => svg.getAttribute("aria-hidden")),
  }));
  expect(badgeState.background).toBe("rgba(0, 0, 0, 0)");
  expect(badgeState.padding).toBe("0px");
  expect(badgeState.icons.length).toBeGreaterThan(0);
  expect(badgeState.icons.every((value) => value === "true")).toBe(true);
  await expect(
    footer.getByText("Castração, vacinação e acompanhamento", { exact: true }),
  ).toBeVisible();

  const socialNav = footer.getByRole("navigation", { name: "Redes sociais da Patas Amigas" });
  await expect(socialNav).toBeVisible();
  const socials = [
    {
      name: "Instagram (@patasamigas) (abre em nova aba)",
      href: "https://www.instagram.com/patasamigas",
    },
    {
      name: "Facebook (/patasamigas) (abre em nova aba)",
      href: "https://www.facebook.com/patasamigas",
    },
    {
      name: "YouTube (@patasamigas) (abre em nova aba)",
      href: "https://www.youtube.com/@patasamigas",
    },
  ];
  for (const social of socials) {
    const link = socialNav.getByRole("link", { name: social.name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", social.href);
    await expect(link).toHaveAttribute("target", "_blank");
    const rel = (await link.getAttribute("rel")) ?? "";
    expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
    const iconsHidden = await link.evaluate((node) => {
      const svgs = Array.from(node.querySelectorAll("svg"));
      return (
        svgs.length > 0 &&
        svgs.every(
          (svg) =>
            svg.getAttribute("aria-hidden") === "true" ||
            Boolean(svg.closest('[aria-hidden="true"]')),
        )
      );
    });
    expect(iconsHidden).toBe(true);
  }

  await expect(footer.getByText("Criado por", { exact: true })).toBeVisible();
  const credit = footer.getByRole("link", { name: "Talyslan Canabarro (abre em nova aba)" });
  await expect(credit).toBeVisible();
  await expect(credit).toHaveAttribute("href", "https://www.talyslan.com.br");
  await expect(credit).toHaveAttribute("target", "_blank");
  await expect(credit).toHaveText("Talyslan Canabarro");
  expect(await credit.evaluate((node) => getComputedStyle(node).textDecorationLine)).toContain(
    "underline",
  );
  const rel = (await credit.getAttribute("rel")) ?? "";
  expect(rel.split(/\s+/)).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
});

test("keyboard tab traverses footer links in logical order with visible focus", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  const links = footer.getByRole("link");
  await expect(links).toHaveCount(11);

  const labels = await links.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("aria-label") ?? (node.textContent ?? "").trim()),
  );
  expect(labels).toEqual([
    "Patas Amigas",
    "Início",
    "Cães",
    "A ONG",
    "Como adotar",
    "contato@patasamigas.example",
    "(00) 00000-0000",
    "Instagram (@patasamigas) (abre em nova aba)",
    "Facebook (/patasamigas) (abre em nova aba)",
    "YouTube (@patasamigas) (abre em nova aba)",
    "Talyslan Canabarro (abre em nova aba)",
  ]);

  await links.first().scrollIntoViewIfNeeded();
  await links.first().focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");

  for (let index = 0; index < labels.length; index += 1) {
    await expect(links.nth(index)).toBeFocused();
    const focusStyle = await links.nth(index).evaluate((element) => {
      const style = getComputedStyle(element);
      const outlineVisible =
        style.outlineStyle !== "none" &&
        Number.parseFloat(style.outlineWidth) > 0 &&
        style.outlineColor !== "rgba(0, 0, 0, 0)";
      const shadowVisible = style.boxShadow !== "none" && style.boxShadow.trim().length > 0;
      return { outlineVisible, shadowVisible };
    });
    expect(focusStyle.outlineVisible || focusStyle.shadowVisible).toBe(true);
    if (index < labels.length - 1) {
      await page.keyboard.press("Tab");
    }
  }

  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("footer")))).toBe(false);
});
