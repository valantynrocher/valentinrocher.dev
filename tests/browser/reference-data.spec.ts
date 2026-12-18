import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import fr from "../../components/case-006/fr.json";
import { url } from "../../content/site";

const path = url("fr", "data");

test("discovery tours the definitions and stops on manual input", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto(`${path}#demo`);
  const scene = page.locator(".reference-engine");
  await expect(scene.getByText(fr.discovery)).toBeVisible();
  await page.clock.fastForward(1650);
  await expect(scene).toHaveAttribute("data-definition", "equipment");
  await scene.getByRole("button", { name: /Services/ }).press("Enter");
  await page.clock.fastForward(8000);
  await expect(scene).toHaveAttribute("data-definition", "services");
  await expect(scene.getByText(fr.discovery)).toHaveCount(0);
});

test("definition changes reshape capabilities and fictional data", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${path}#demo`);
  const scene = page.locator(".reference-engine");
  await expect(scene).toHaveAttribute("data-definition", "spaces");
  await expect(scene.getByRole("checkbox")).toHaveCount(3);

  await scene.getByRole("button", { name: /Services/ }).press("Enter");
  await expect(scene).toHaveAttribute("data-definition", "services");
  await expect(scene.getByRole("checkbox")).toHaveCount(1);
  await expect(scene.getByText(fr.capacity, { exact: true })).toHaveCount(0);
  await expect(scene.getByText(fr.properties, { exact: true })).toHaveCount(0);

  await scene.getByRole("button", { name: /Équipements/ }).press("Enter");
  await expect(scene).toHaveAttribute("data-definition", "equipment");
  const properties = scene.getByRole("textbox", { name: `${fr.properties} 1` });
  await properties.fill("");
  await expect(scene.locator(".entry-meta").first()).not.toContainText(fr.properties);
  const name = scene.getByRole("textbox", { name: `${fr.nameField} 1` });
  await name.fill("Matériel modifié");
  await expect(name).toHaveValue("Matériel modifié");
});

test("narrow viewport, keyboard and reduced motion remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${path}#demo`);
  const scene = page.locator(".reference-engine");
  await expect(scene.getByText(fr.discovery)).toHaveCount(0);
  await scene.getByRole("button", { name: /Services/ }).press("Enter");
  await expect(scene).toHaveAttribute("data-definition", "services");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const audit = await new AxeBuilder({ page }).include(".reference-engine").analyze();
  expect(audit.violations).toEqual([]);
});
