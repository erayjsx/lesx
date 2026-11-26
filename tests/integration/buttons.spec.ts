import { expect, test } from "@playwright/test";

const docs = "http://localhost:4322/components";

test("button variants preserve the destructive color when the Docs palette changes", async ({
  page,
}) => {
  await page.goto(`${docs}/button/`);
  const themeToggle = page.locator("[data-theme-toggle]");
  const appearanceTrigger = page.getByRole("button", {
    name: "Colors and radius",
  });
  const solid = page
    .getByRole("region", { name: "Danger button" })
    .getByRole("button")
    .first();
  const quiet = page
    .getByRole("region", { name: "Danger quiet button" })
    .getByRole("button")
    .first();

  // Cycle through Light and Dark themes and verify danger color stays consistent across palettes.
  for (const [mode, red] of [
    ["light", "rgb(150, 63, 73)"],
    ["dark", "rgb(227, 138, 148)"],
  ] as const) {
    while ((await page.locator("html").getAttribute("data-lesx-theme")) !== mode) {
      await themeToggle.click();
    }
    await expect(solid).toHaveCSS("background-color", red);

    await appearanceTrigger.click();
    for (const scheme of ["neutral", "blue", "violet", "green"]) {
      await page.locator(`button[data-palette="${scheme}"]`).click();
      await expect(solid).toHaveCSS("background-color", red);
      await expect(quiet).toHaveCSS("color", red);
    }
    await page.keyboard.press("Escape");
  }
});

test("Docs IconButton and ButtonGroup examples expose named controls without mock actions", async ({
  page,
}) => {
  await page.goto(`${docs}/icon-button/`);
  const icons = page.getByRole("region", { name: "Icon button preview" });
  const action = icons.getByRole("button", { name: "Confirm", exact: true });
  await expect(action).toHaveCSS("width", "32px");
  await expect(action).toHaveCSS("height", "32px");
  await action.press("Enter");
  await expect(icons.getByRole("status")).toHaveCount(0);

  await page.goto(`${docs}/button-group/`);
  const group = page.getByRole("group", { name: "Text alignment" }).first();
  const left = group.getByRole("button", { name: "Left" });
  const center = group.getByRole("button", { name: "Center" });
  await expect(group).toBeVisible();
  await expect(center).toHaveCSS("border-left-width", "0px");
  await expect(center).toHaveCSS("border-top-left-radius", "0px");
  const first = (await left.boundingBox())!;
  const second = (await center.boundingBox())!;
  expect(Math.abs(first.x + first.width - second.x)).toBeLessThanOrEqual(2);
  await left.focus();
  await page.keyboard.press("Tab");
  await expect(center).toBeFocused();
  await center.press("Enter");

  await group.evaluate((element) =>
    element.setAttribute("data-orientation", "vertical"),
  );
  await expect(center).toHaveCSS("border-top-width", "0px");
  const top = (await left.boundingBox())!;
  const bottom = (await center.boundingBox())!;
  expect(Math.abs(top.y + top.height - bottom.y)).toBeLessThanOrEqual(2);
});
