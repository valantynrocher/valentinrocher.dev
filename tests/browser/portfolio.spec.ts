import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import seatsEn from "../../components/case-005/en.json";
import seatsFr from "../../components/case-005/fr.json";
import studyEn from "../../content/access.en.json";
import studyFr from "../../content/access.fr.json";
import en from "../../content/en.json";
import fr from "../../content/fr.json";
import { cases, pages, profile, url } from "../../content/site";
import { site } from "../../i18n/locales";

for (const locale of ["fr", "en"] as const) {
  const other = locale === "fr" ? "en" : "fr";
  const t = locale === "fr" ? fr : en;
  const study = locale === "fr" ? studyFr : studyEn;
  for (const key of pages.filter((p) => p !== "home")) {
    test(`${locale} / ${key}`, async ({ page }, info) => {
      const path = url(locale, key);
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      if (key === "access") {
        const article = page.locator("article");
        await expect(article.locator("h1")).toHaveText(t.accessTitle);
        await expect(article.locator("h2")).toHaveText([
          study.intro.heading,
          study.role.heading,
          study.choices,
          study.delivery,
          study.outcome.heading,
          study.lesson.heading,
        ]);
        await expect(article.locator("ol h3")).toHaveCount(3);
        await expect(article.locator("ul li")).toHaveText(study.features);
        for (const line of [
          study.subtitle,
          t.accessContext,
          ...study.intro.paragraphs,
          ...study.role.paragraphs,
          ...study.decisions.flatMap((d) => [d.heading, ...d.paragraphs]),
          study.lead,
          study.billing,
          ...study.outcome.paragraphs,
          ...study.lesson.paragraphs,
        ]) {
          await expect(article).toContainText(line);
        }
        for (const warning of [t.draft, t.verify, t.permission, t.proof]) {
          await expect(article).not.toContainText(warning);
        }
        await expect(article).not.toContainText(
          /à documenter|non établie?s?|unverified|Document the workspace/i,
        );
        await expect(article.locator("#demo small")).toHaveText(/données fictives|fictional data/i);
      } else if (key === "work") {
        await expect(page.locator(".feature .draft")).toHaveText(Array(4).fill(t.draft));
        await expect(page.locator(`.feature[href="${url(locale, "access")}"] .draft`)).toHaveCount(
          0,
        );
      } else if (cases.some((id) => id === key)) {
        await expect(page.locator("article .draft")).toHaveText(t.draft);
        await expect(page.locator("article")).toContainText(t.permission);
      }
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", site + path);
      await expect(page.locator(`link[hreflang=${other}]`)).toHaveAttribute(
        "href",
        site + url(other, key),
      );
      await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
      await expect(page.locator(`.lang a[lang=${other}]`)).toHaveAttribute("href", url(other, key));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: info.outputPath(`${key}.png`),
        fullPage: true,
        animations: "disabled",
      });
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect.soft(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
      for (const width of [320, 390, 801, 1024]) {
        await page.setViewportSize({ width, height: 844 });
        expect
          .soft(await page.evaluate(() => document.documentElement.scrollWidth), path)
          .toBe(width);
      }
    });
  }
  test(`${locale} / access story by keyboard and language switch`, async ({ page }) => {
    const labels = locale === "fr" ? seatsFr : seatsEn;
    const translated = locale === "fr" ? seatsEn : seatsFr;
    await page.goto(url(locale, "access"));
    await page.locator(".intro .primary").click();
    const lab = page.locator("#demo [data-scene]");
    await expect(lab).toBeInViewport();
    const button = lab.getByRole("button", { name: labels.next });
    await lab.getByRole("button", { name: labels.invite }).press("Enter");
    await expect(lab).toContainText("sam@example.com");
    await expect(lab).toContainText(labels.role);
    await expect(lab).toContainText(labels.pending);
    await expect(lab.locator("[data-assigned]")).toHaveCount(2);
    await expect(lab).toContainText("2 / 2");
    await button.press("Space");
    await expect(lab).toContainText(labels.limited);
    await expect(lab).toContainText(labels.registered);
    const sam = lab.locator("[data-assigned]").filter({ hasText: "Sam" });
    await expect(sam).toHaveAttribute("data-assigned", "false");
    await expect(sam.getByText(labels.unseated)).toBeVisible();
    await expect(lab.locator('[data-assigned="true"]')).toHaveCount(2);
    await expect(lab).toContainText(`3 ${labels.active.toLowerCase()}`);
    await expect(lab.getByRole("status")).toContainText(labels.acceptText);
    await expect(lab).toContainText("2 / 2");
    await expect(lab).not.toContainText(labels.pending);
    await button.press("Enter");
    await expect(lab).toContainText("3 / 3");
    await expect(lab).toContainText(labels.ready);
    await expect(lab).toContainText(labels.seated);
    await expect(sam).toHaveAttribute("data-assigned", "true");
    await expect(sam).not.toContainText(labels.unseated);
    await expect(lab).not.toContainText(labels.granted);
    await button.press("Enter");
    await expect(button).toBeFocused();
    await expect(lab).toContainText(labels.granted);
    await expect(lab).toContainText(labels.guest);
    await expect(lab).not.toContainText(labels.ready);
    await expect(lab).toContainText("3 / 3");
    await button.press("Enter");
    await expect(lab.locator("dd")).toHaveText(["3", "3", "0", "0"]);
    await lab.getByRole("button", { name: labels.prev }).press("Space");
    await expect(lab).toHaveAttribute("data-scene", "refresh");
    await page.locator(`.lang a[lang=${other}]`).click();
    await expect(page).toHaveURL(`${url(other, "access")}#demo`);
    await expect(lab.getByRole("button", { name: translated.next })).toBeVisible();
    await expect(lab).toContainText(translated.inviteText);
  });
  test(`${locale} / configuration and empty directory`, async ({ page }) => {
    await page.goto(url(locale, "data"));
    const preview = page.locator(".preview");
    const features = page.getByRole("checkbox");
    await expect(preview.locator("strong").first()).toHaveText("Studio");
    await features.first().press("Space");
    await features.last().press("Space");
    await expect(preview.locator("p").first()).toContainText("6");
    await features.nth(1).press("Space");
    await page.getByRole("textbox").first().fill("Alpha");
    await expect(preview.locator("strong").first()).toHaveText("Alpha");
    await expect(preview.locator("div").first()).toHaveCSS("background-color", "rgb(246, 91, 181)");
    await page.getByRole("combobox").first().selectOption("tools");
    await expect(features).toHaveCount(2);
    await expect(preview.locator("p")).toHaveCount(0);
    for (const field of await page.getByRole("textbox").all()) await field.fill(" ");
    await expect(preview.locator("strong")).toHaveCount(0);
    await expect(preview.locator("p")).toBeVisible();
    await page.locator(".reset").press("Enter");
    await expect(page.locator(".reset")).toBeFocused();
    await expect(preview.locator("strong")).toHaveCount(2);
  });
  for (const intent of ["hire", "project"]) {
    test(`${locale} / ${intent}`, async ({ page, request }) => {
      await page.goto(`/${locale}`);
      await page.locator(`footer a[href$="#${intent}"]`).click();
      await expect(page).toHaveURL(`${url(locale, "contact")}#${intent}`);
      await expect(page.locator(`#${intent}`)).toBeInViewport();
      await expect(page.locator("a[href^='mailto:']")).toHaveCount(profile.email ? 2 : 0);
      if (intent === "hire") {
        await page.locator("#hire a.line").click();
        await expect(page).toHaveURL(url(locale, "about"));
        await expect(page.locator("a[download]")).toHaveCount(
          Object.values(profile.cv).filter(Boolean).length,
        );
        for (const link of Object.values(profile.cv))
          if (link) expect((await request.get(link)).ok()).toBe(true);
      }
    });
  }
}
test("rejects mixed locale slugs", async ({ request }) => {
  expect((await request.get("/en/realisations")).status()).toBe(404);
});

test("discovery and keyboard menu", async ({ page, isMobile }) => {
  await page.goto("/fr");
  if (isMobile) {
    const menu = page.getByRole("button", { name: /Menu/ });
    await menu.press("Enter");
    await expect(page.locator("#links a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
  }
  await page.locator("#work .primary").click();
  await expect(page.locator(".feature")).toHaveCount(5);
  await page.locator(".feature").nth(1).click();
  await expect(page).toHaveURL(url("fr", "data"));
  await page.locator(".intro .primary").click();
  await expect(page.locator("#demo")).toBeInViewport();
});
test("review metadata endpoints", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<loc>");
  expect((await request.get("/preview")).headers()["content-type"]).toContain("image/png");
});
