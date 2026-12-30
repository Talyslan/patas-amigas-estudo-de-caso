import { expect, test } from "@playwright/test";
import { expectNoOverflow, STAT_ENTRIES, statFinalValue } from "./helpers";

test.use({ viewport: { width: 1280, height: 800 } });

const adoptionStepTitles = ["Escolha seu cão", "Converse com a ONG", "Leve para casa"];

test("home exposes hero badge, one heading, ordered sections and accessible stats", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");

  await expect(
    main.getByRole("heading", {
      level: 1,
      name: "Um novo melhor amigo está esperando por você",
    }),
  ).toBeVisible();
  await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);

  const badges = main.getByText("Adoção responsável", { exact: true });
  await expect(badges).toHaveCount(1);
  const badgeState = await badges.evaluate((node) => ({
    background: getComputedStyle(node).backgroundColor,
    padding: getComputedStyle(node).padding,
    icons: Array.from(node.querySelectorAll("svg")).map((svg) => svg.getAttribute("aria-hidden")),
  }));
  expect(badgeState.background).toBe("rgba(0, 0, 0, 0)");
  expect(badgeState.padding).toBe("0px");
  expect(badgeState.icons.length).toBeGreaterThan(0);
  expect(badgeState.icons.every((value) => value === "true")).toBe(true);
  await expect(main.getByText("ONG Patas Amigas", { exact: true })).toHaveCount(0);

  await expect(
    main.getByRole("link", { name: "Ver cães para adoção", exact: true }),
  ).toHaveAttribute("href", "/caes");
  await expect(
    main.getByRole("link", { name: "Conhecer a ONG", exact: true }).first(),
  ).toHaveAttribute("href", "/ong");

  const sectionIds = await main
    .locator("section[id]")
    .evaluateAll((nodes) => nodes.map((node) => node.id));
  expect(sectionIds).toEqual(["caes", "ong", "adocao"]);

  for (const stat of STAT_ENTRIES) {
    await expect(main.getByText(stat.label, { exact: true })).toBeVisible();
    expect(await statFinalValue(page, stat.value)).toBe(stat.value);
  }
});

test("home statement band curve aligns with the final CTA and stays visible above it", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");

  await expect(
    main.getByRole("heading", { level: 2, name: "Cada adoção transforma duas vidas." }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { level: 2, name: "Pronto para dar um lar a um novo amigo?" }),
  ).toBeVisible();

  const geometry = await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll("h2")).find(
      (node) => (node.textContent ?? "").trim() === "Cada adoção transforma duas vidas.",
    );
    const section = heading?.closest("section");
    const curve = section?.querySelector('svg[aria-hidden="true"][preserveAspectRatio="none"]');
    const next = section?.nextElementSibling;
    const nextHeading = next?.querySelector("h2");
    if (!section || !curve || !next || !nextHeading) return null;
    const curveRect = curve.getBoundingClientRect();
    const nextRect = next.getBoundingClientRect();
    const nextHeadingRect = nextHeading.getBoundingClientRect();
    return {
      curveTop: curveRect.top,
      curveBottom: curveRect.bottom,
      curveWidth: curveRect.width,
      curveLeft: curveRect.left,
      nextTop: nextRect.top,
      nextHeadingTop: nextHeadingRect.top,
      viewportWidth: window.innerWidth,
    };
  });
  expect(geometry).not.toBeNull();
  if (!geometry) throw new Error("Statement curve geometry unavailable");
  expect(Math.abs(geometry.curveTop - geometry.nextTop)).toBeLessThanOrEqual(2);
  expect(geometry.curveLeft).toBeGreaterThanOrEqual(-0.5);
  expect(Math.abs(geometry.curveWidth - geometry.viewportWidth)).toBeLessThanOrEqual(1.5);
  expect(geometry.curveBottom).toBeLessThanOrEqual(geometry.nextHeadingTop);
  expect(geometry.curveBottom).toBeGreaterThan(geometry.curveTop);

  await page.evaluate(
    (top) => window.scrollTo({ top: Math.max(0, top - 300), behavior: "instant" }),
    geometry.curveTop + (await page.evaluate(() => window.scrollY)),
  );
  await expect
    .poll(() =>
      page.evaluate(() => {
        const heading = Array.from(document.querySelectorAll("h2")).find(
          (node) => (node.textContent ?? "").trim() === "Cada adoção transforma duas vidas.",
        );
        const curve = heading?.closest("section")?.querySelector("svg");
        if (!curve) return false;
        const rect = curve.getBoundingClientRect();
        return rect.top > 0 && rect.top < window.innerHeight - 80;
      }),
    )
    .toBe(true);

  const paintOrder = await page.evaluate(() => {
    const heading = Array.from(document.querySelectorAll("h2")).find(
      (node) => (node.textContent ?? "").trim() === "Cada adoção transforma duas vidas.",
    );
    const curve = heading?.closest("section")?.querySelector("svg");
    const path = curve?.querySelector("path");
    if (!curve || !path) return null;
    const rect = curve.getBoundingClientRect();
    path.style.pointerEvents = "auto";
    const samples = [100, 400, 640, 900, 1180].map((x) => {
      const stack = document.elementsFromPoint(x, Math.round(rect.top + 10));
      const topElement = stack[0] ?? null;
      return {
        x,
        topTag: topElement?.tagName ?? null,
        curveOnTop: Boolean(topElement && curve.contains(topElement)),
        nextOnTop: Boolean(topElement?.closest("section, div") && !curve.contains(topElement)),
      };
    });
    path.style.pointerEvents = "";
    return samples;
  });
  expect(paintOrder).not.toBeNull();
  for (const sample of paintOrder ?? []) {
    expect(sample.curveOnTop, `Curve hidden at x=${sample.x} (top element ${sample.topTag})`).toBe(
      true,
    );
  }
});

test("home equal-height adoption steps on desktop stack naturally on mobile", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const measureCards = (titles: readonly string[]) =>
    page.evaluate((expectedTitles) => {
      return expectedTitles.map((title) => {
        const heading = Array.from(document.querySelectorAll("main h3")).find(
          (node) => (node.textContent ?? "").trim() === title,
        );
        if (!heading) return null;
        const card = heading.parentElement?.parentElement;
        if (!card) return null;
        const rect = card.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      });
    }, titles);

  for (const path of ["/", "/adocao"]) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    await page
      .getByRole("main")
      .getByRole("heading", { level: 3, name: adoptionStepTitles[0], exact: true })
      .scrollIntoViewIfNeeded();
    const cards = (await measureCards(adoptionStepTitles)).filter(
      (card): card is { x: number; y: number; width: number; height: number } => card !== null,
    );
    expect(cards).toHaveLength(3);
    for (const card of cards) {
      expect(Math.abs(card.y - cards[0].y)).toBeLessThanOrEqual(1);
      expect(Math.abs(card.height - cards[0].height)).toBeLessThanOrEqual(1);
    }
    expect(cards[1].x).toBeGreaterThan(cards[0].x);
    expect(cards[2].x).toBeGreaterThan(cards[1].x);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await page
      .getByRole("main")
      .getByRole("heading", { level: 3, name: adoptionStepTitles[0], exact: true })
      .scrollIntoViewIfNeeded();
    const mobileCards = (await measureCards(adoptionStepTitles)).filter(
      (card): card is { x: number; y: number; width: number; height: number } => card !== null,
    );
    expect(mobileCards).toHaveLength(3);
    expect(Math.abs(mobileCards[0].x - mobileCards[1].x)).toBeLessThanOrEqual(1);
    expect(Math.abs(mobileCards[1].x - mobileCards[2].x)).toBeLessThanOrEqual(1);
    expect(mobileCards[1].y).toBeGreaterThanOrEqual(mobileCards[0].y + mobileCards[0].height);
    expect(mobileCards[2].y).toBeGreaterThanOrEqual(mobileCards[1].y + mobileCards[1].height);
    await expectNoOverflow(page);
  }
});

test("home final calls to action route to adoption and decorations stay within the viewport", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");

  const finalWhatsApp = main.getByRole("link", { name: "Quero adotar um cão", exact: true });
  await expect(finalWhatsApp).toHaveAttribute("target", "_blank");
  await expect(finalWhatsApp).toHaveAttribute("href", /^https:\/\/wa\.me\/550000000000\?text=/);

  const adoptionLinks = main.getByRole("link", { name: "Como adotar", exact: true });
  await expect(adoptionLinks).toHaveCount(2);
  const hrefs = await adoptionLinks.evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("href")),
  );
  expect(hrefs).toEqual(["/adocao", "/adocao"]);

  const curves = main.locator('svg[aria-hidden="true"][preserveAspectRatio="none"]');
  await expect(curves).toHaveCount(4);
  const curveState = await curves.evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      return {
        width: rect.width,
        left: rect.left,
        right: rect.right,
        viewportWidth: window.innerWidth,
        pointerEvents: getComputedStyle(node).pointerEvents,
      };
    }),
  );
  for (const curve of curveState) {
    expect(curve.width).toBeGreaterThan(0);
    expect(Math.abs(curve.width - curve.viewportWidth)).toBeLessThanOrEqual(1.5);
    expect(curve.left).toBeGreaterThanOrEqual(-0.5);
    expect(curve.right).toBeLessThanOrEqual(curve.viewportWidth + 0.5);
    expect(curve.pointerEvents).toBe("none");
  }

  await expectNoOverflow(page);
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expectNoOverflow(page);
});
