import { test, expect } from "@playwright/test";

for (const width of [360, 768, 1440]) {
  test(`homepage layout at ${width}px`, async ({ page }) => {
    const hydrationWarnings: string[] = [];
    page.on("console", message => {
      if (message.type() === "error" && /hydration|hydrated|didn't match/i.test(message.text())) hydrationWarnings.push(message.text());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("greenhouses");
    await expect(page.getByText("Fresh from our greenhouses.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Send us a message" })).toBeVisible();
    await expect(page.getByTitle("Map of Gakoro, Gacaca, Musanze, Rwanda")).toBeVisible();
    const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflows).toBe(false);
    expect(hydrationWarnings).toEqual([]);
    for (const selector of ["#about", "#products", "#from-seed-to-delivery", "#why-greenhouse", "#gallery", "#training", "#contact"]) {
      await page.locator(selector).scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
    }
    await expect(page.locator("#about")).toHaveCSS("opacity", "1");
    await expect(page.locator("#why-greenhouse")).toHaveCSS("opacity", "1");
    await page.locator("#home").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `test-results/sanejo-${width}.png`, fullPage: true });
  });
}

test("mobile navigation opens and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Mobile navigation" })).toHaveCount(0);
});

