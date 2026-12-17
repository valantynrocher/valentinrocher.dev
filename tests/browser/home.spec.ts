import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("navigation, language and contact", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/fr$/);
  await page.keyboard.press("Tab");
  await expect(page.getByText("Aller au contenu")).toBeFocused();
  if (isMobile) await page.getByRole("button", { name: /Menu/ }).click();
  await page.getByRole("navigation").getByText("Réalisations").click();
  await expect(page).toHaveURL(/#work$/);
  await page.getByText("EN", { exact: true }).click();
  await expect(page).toHaveURL(/\/en#work$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  if (isMobile) await page.getByRole("button", { name: /Menu/ }).click();
  await page.getByText("Get in touch").filter({ visible: true }).click();
  for (const summary of await page.locator("summary").all()) {
    await summary.click();
    await expect(page.locator("details[open] p")).toBeVisible();
  }
  await page.getByText("FR", { exact: true }).click();
  await expect(page).toHaveURL(/\/fr#contact$/);
});
test("invitation and acceptance by keyboard", async ({ page, isMobile }) => {
  await page.goto("/fr");
  if (isMobile) await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  const button = page.locator("figure button");
  for (const state of ["Invitation en attente", "Accès accordé", "2 membres actifs"]) {
    await button.press("Enter");
    await expect(page.getByRole("status")).toContainText(state);
    if (isMobile)
      expect(
        await page.locator("figure").evaluate((el) => el.getAnimations({ subtree: true }).length),
      ).toBe(0);
  }
});
for (const locale of ["fr", "en"])
  test(`${locale} layout and accessibility`, async ({ page }, info) => {
    await page.goto(`/${locale}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".pillars h3")).toHaveCount(3);
    await page.screenshot({ path: info.outputPath(`${locale}.png`), fullPage: true });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    for (const width of [320, 375, 430, 768, 820, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), String(width)).toBe(
        width,
      );
    }
  });
