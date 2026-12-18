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
for (const [locale, assemble, separate, layers, product] of [
  ["fr", "Assembler", "Décomposer", "Du besoin au code", "Produit assemblé"],
  ["en", "Assemble", "Show layers", "From need to code", "Working product"],
]) {
  test(`${locale} assembles and separates the product by keyboard`, async ({
    page,
    isMobile,
  }, info) => {
    await page.goto(`/${locale}`);
    await page.evaluate(() => document.fonts.ready);
    const figure = page.getByRole("figure");
    const button = figure.getByRole("button", { name: new RegExp(`^(${assemble}|${separate})$`) });
    const status = figure.getByRole("status");
    const ui = figure.locator(".interface");
    await expect(button).toHaveAccessibleName(assemble);
    await expect(status).toHaveText(layers);
    await expect(ui).toHaveCSS("opacity", "0");
    await page.locator(".actions a").last().focus();
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(status).toHaveText(product);
    await expect(button).toHaveAccessibleName(separate);
    if (isMobile) {
      await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
      await expect(figure.locator(".motion-toggle")).toBeHidden();
      expect(await figure.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    }
    await expect(ui).toHaveCSS("opacity", "1");
    await expect(figure.locator(".source-code")).toHaveCSS("opacity", "0");
    await page.screenshot({
      path: info.outputPath(`${locale}-assembled.png`),
      fullPage: true,
      animations: "disabled",
    });
    await page.keyboard.press("Space");
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleName(assemble);
    await expect(status).toHaveText(layers);
    await expect(ui).toHaveCSS("opacity", "0");
    await expect(figure.locator(".source-code")).toHaveCSS("opacity", "1");
  });
}
test("idle motion can be paused and assembly remains usable", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  if (isMobile) await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/fr");
  await page.evaluate(() => document.fonts.ready);
  const figure = page.getByRole("figure");
  const code = figure.locator(".code-layer");
  const toggle = figure.locator(".motion-toggle");
  await expect(code).toHaveCSS("animation-play-state", "running");
  const lift = () => code.evaluate((el) => getComputedStyle(el).translate);
  const start = await lift();
  await expect.poll(lift).not.toBe(start);
  await expect(toggle).toHaveAccessibleName(/Suspendre/);
  await toggle.press("Space");
  await expect(toggle).toHaveAccessibleName(/Reprendre/);
  await expect(code).toHaveCSS("animation-play-state", "paused");
  await figure.getByRole("button", { name: "Assembler" }).click();
  await expect(figure.locator(".interface")).toHaveCSS("opacity", "1");
  expect(
    await figure
      .locator("svg[role=img]")
      .evaluate((svg) =>
        svg.getAnimations({ subtree: true }).some((animation) => animation.playState === "running"),
      ),
  ).toBe(false);
  await figure.getByRole("button", { name: "Décomposer" }).click();
  await toggle.press("Enter");
  await expect(code).toHaveCSS("animation-play-state", "running");
  await figure.getByRole("button", { name: "Assembler" }).click();
  await expect(figure.locator(".product-check")).toHaveCSS("stroke-dashoffset", "0px");
  await expect(figure.locator(".interface")).toHaveCSS("opacity", "1");
  await expect(code).toHaveCSS("translate", "0px");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width,
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(toggle).toBeHidden();
  await figure.getByRole("button", { name: "Décomposer" }).click();
  await expect(figure.locator(".source-code")).toHaveCSS("opacity", "1");
  expect(await figure.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
});
for (const locale of ["fr", "en"])
  test(`${locale} layout and accessibility`, async ({ page, isMobile }, info) => {
    await page.goto(`/${locale}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".pillars h3")).toHaveCount(3);
    await page.screenshot({
      path: info.outputPath(`${locale}.png`),
      fullPage: true,
      animations: "disabled",
    });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    for (const width of [320, 360, 375, 390, 430, 768, 820, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), String(width)).toBe(
        width,
      );
      if (isMobile && width <= 390) {
        const button = page.getByRole("figure").getByRole("button");
        if (width === 320)
          await page.screenshot({ path: info.outputPath(`${locale}-320.png`), fullPage: true });
        await button.tap();
        await expect(page.locator(".interface")).toHaveCSS("opacity", "1");
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await button.tap();
        await expect(page.locator(".interface")).toHaveCSS("opacity", "0");
      }
    }
  });
