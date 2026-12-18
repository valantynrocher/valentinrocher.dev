import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import fr from "../../components/case-005/fr.json";
import { scenes } from "../../components/case-005/story";
import { url } from "../../content/site";

const path = url("fr", "access");

test("automatic story pauses off screen, resumes, finishes once and replays", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
  await page.clock.pauseAt(new Date("2026-01-01T10:01:00Z"));
  await page.goto(path);
  const stage = page.locator("#demo [data-scene]");
  const running = (value: boolean) => expect(stage).toHaveAttribute("data-running", String(value));
  const moveIntoView = () =>
    stage.evaluate((e) => e.scrollIntoView({ behavior: "instant", block: "center" }));
  const button = (name: string) => stage.getByRole("button", { name, exact: true });
  await expect(button(fr.pause)).toBeAttached();
  await page.clock.fastForward(60000);
  await expect(stage).toHaveAttribute("data-scene", "invite");
  await moveIntoView();
  await running(true);
  // Headless Chromium keeps background pages visible. Exercise the same
  // visibilitychange handler with a controlled document.hidden value.
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, "hidden", { configurable: true, value });
      document.dispatchEvent(new Event("visibilitychange"));
    }, hidden);
  await setHidden(true);
  await running(false);
  await page.clock.fastForward(60000);
  await expect(stage).toHaveAttribute("data-scene", "invite");
  await setHidden(false);
  await running(true);
  await page.clock.fastForward(scenes[0].actionMs);
  await expect(stage).toContainText(fr.pending);
  await page.clock.fastForward(scenes[0].readMs / 2);
  await button(fr.pause).press("Enter");
  await running(false);
  await page.clock.fastForward(60000);
  await expect(stage).toHaveAttribute("data-scene", "invite");
  await button(fr.play).press("Space");
  await running(true);
  await page.clock.fastForward(scenes[0].readMs / 2);
  await expect(stage).toHaveAttribute("data-scene", "accept");
  await expect(stage).toHaveAttribute("data-acting", "true");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await running(false);
  await page.clock.fastForward(60000);
  await expect(stage).toHaveAttribute("data-acting", "true");
  await moveIntoView();
  await running(true);
  for (const scene of scenes.slice(1)) {
    await expect(stage).toHaveAttribute("data-scene", scene.id);
    if (scene.id === "accept") await expect(stage.locator("[data-assigned]")).toHaveCount(2);
    if (scene.id === "expand") {
      await expect(stage).toContainText(fr.adding);
      await expect(stage).toContainText("2 / 2");
      await expect(stage).toContainText(fr.unseated);
    }
    if (scene.id === "refresh") {
      await expect(stage).toContainText(fr.refreshing);
      await expect(stage).toContainText("3 / 3");
      await expect(stage).not.toContainText(fr.granted);
    }
    if (scene.actionMs) await page.clock.fastForward(scene.actionMs);
    await expect(stage).toHaveAttribute("data-acting", "false");
    if (scene.id === "accept")
      await expect(stage.locator('[data-assigned="false"]')).toContainText(fr.unseated);
    if (scene.id === "expand") {
      await expect(stage).toContainText(fr.seated);
      await expect(stage.locator('[data-assigned="true"]')).toHaveCount(3);
    }
    if (scene.id === "refresh") await expect(stage).toContainText(fr.granted);
    if (scene.readMs) await page.clock.fastForward(scene.readMs);
  }
  await running(false);
  await page.clock.fastForward(60000);
  await expect(stage).toHaveAttribute("data-scene", "summary");
  await expect(stage.locator("dl")).toHaveCSS("opacity", "1");
  await expect(stage.getByRole("status")).toBeEmpty();
  await button(fr.replay).press("Enter");
  await running(true);
  await expect(stage).toHaveAttribute("data-scene", "invite");
});

test("reduced motion, narrow screen and keyboard scene selection", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 680 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${path}#demo`);
  const stage = page.locator("[data-scene]");
  await expect(stage.getByRole("button", { name: fr.reset })).toBeVisible();
  await expect(stage).toHaveAttribute("data-running", "false");
  await expect(stage).toHaveAttribute("data-scene", "invite");
  await expect(stage.getByRole("button", { name: fr.pause })).toHaveCount(0);
  for (const { id } of scenes) {
    const select = stage.getByRole("button", { name: fr[id] });
    await select.press("Enter");
    await expect(select).toHaveAttribute("aria-current", "step");
    await expect(stage).toHaveAttribute("data-scene", id);
    expect(await stage.evaluate((e) => e.getAnimations({ subtree: true }).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
  const audit = await new AxeBuilder({ page }).include("#demo").analyze();
  expect(audit.violations).toEqual([]);
  await stage.getByRole("button", { name: fr.reset }).press("Space");
  await expect(stage).toHaveAttribute("data-scene", "invite");
});

test("the full story is available without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto(`${path}#demo`);
    const demo = page.locator("#demo");
    await expect(demo.locator("h4")).toHaveText(fr.invite);
    await expect(demo.getByRole("button")).toHaveCount(0);
    await demo.locator("summary").press("Enter");
    await expect(demo.locator("ol li")).toHaveCount(scenes.length);
    await expect(demo.locator("dd")).toHaveText(["3", "3", "0", "0"]);
  } finally {
    await page.close();
  }
});
