import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import fr from "../../components/case-006/fr.json";
import { url } from "../../content/site";

const path = url("fr", "data");

test("the guided story starts when visible, completes once, then offers variants", async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto(`${path}#demo`);
  const scene = page.locator(".case006");
  await expect(scene.locator(".case006-copy h3")).toHaveText(fr.sceneTitle1);
  await page.screenshot({ path: info.outputPath("scene-1-before.png") });
  await expect(scene.getByRole("button", { name: fr.pause })).toBeVisible();
  for (const title of [fr.sceneTitle2, fr.sceneTitle3, fr.sceneTitle4, fr.sceneTitle5]) {
    await page.clock.fastForward(5200);
    await expect(scene.locator(".case006-copy h3")).toHaveText(title);
    await page.waitForTimeout(800);
    await page.screenshot({
      path: info.outputPath(
        `scene-${title === fr.sceneTitle5 ? "5-result" : title === fr.sceneTitle4 ? "4-variants" : title === fr.sceneTitle3 ? "3-decision" : "2-overlap"}.png`,
      ),
    });
  }
  await page.clock.fastForward(5200);
  await expect(scene.getByRole("heading", { name: fr.exploreTitle })).toBeVisible();
  await page.screenshot({ path: info.outputPath("scene-explore.png") });
  await expect(scene.getByRole("button", { name: fr.replay })).toBeVisible();
  await expect(scene.locator(".case006-counts")).toContainText("11");
});

test("pause, scene navigation and replay keep a stable ending", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto(`${path}#demo`);
  const scene = page.locator(".case006");
  await scene.getByRole("button", { name: fr.pause }).click();
  await page.clock.fastForward(16000);
  await expect(scene.locator(".case006-copy h3")).toHaveText(fr.sceneTitle1);
  await scene.getByRole("button", { name: fr.nextScene }).click();
  await expect(scene.locator(".case006-copy h3")).toHaveText(fr.sceneTitle2);
  for (let index = 0; index < 3; index += 1) {
    await scene.getByRole("button", { name: fr.nextScene }).click();
  }
  await expect(scene.getByRole("button", { name: fr.replay })).toBeVisible();
  await scene.getByRole("button", { name: fr.replay }).click();
  await expect(scene.locator(".case006-copy h3")).toHaveText(fr.sceneTitle1);
});

test("variant exploration uses only allowed capabilities and works with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto(`${path}#demo`);
  const scene = page.locator(".case006");
  const verticalOrder = await scene.evaluate((root) => {
    const headerElement = root.querySelector(".case006-heading h2");
    const labelElement = root.querySelector(".case006-copy > small");
    if (!headerElement || !labelElement) throw new Error("Story heading elements are missing");
    const header = headerElement.getBoundingClientRect();
    const sceneLabel = labelElement.getBoundingClientRect();
    return { headerBottom: header.bottom, sceneLabelTop: sceneLabel.top };
  });
  expect(verticalOrder.sceneLabelTop).toBeGreaterThanOrEqual(verticalOrder.headerBottom);
  await scene.getByRole("button", { name: fr.nextScene }).click();
  await expect(scene.locator(".case006-copy h3")).toHaveText(fr.sceneTitle2);
  for (let index = 0; index < 3; index += 1) {
    await scene.getByRole("button", { name: fr.nextScene }).click();
  }
  await expect(scene.getByRole("heading", { name: fr.exploreTitle })).toBeVisible();
  await scene.getByRole("button", { name: fr.needservices }).click();
  await expect(scene.locator(".variant-detail ul li")).toHaveText([fr.category]);
  await expect(scene.locator(".variant-detail")).toContainText(fr.descriptionservices);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const audit = await new AxeBuilder({ page }).include(".case006").analyze();
  expect(audit.violations).toEqual([]);
});
