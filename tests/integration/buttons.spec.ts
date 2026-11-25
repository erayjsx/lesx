import { expect, test } from "@playwright/test";

const docs = "http://localhost:4322/components";

test("button variants preserve the destructive color when the Docs palette changes", async ({
  page,
}) => {
  await page.goto(`${docs}/button/`);
  const theme = page.getByRole("combobox", { name: "Theme" });
  const palette = page.getByRole("combobox", { name: "Color scheme" });
  const preview = page.getByRole("region", { name: "Button variants" });
  const solid = preview.getByRole("button", { name: "Danger", exact: true });
  const quiet = preview.getByRole("button", {
    name: "Danger quiet",
    exact: true,
  });

  for (const [mode, red] of [
    ["Light", "rgb(150, 63, 73)"],
    ["Dark", "rgb(227, 138, 148)"],
  ]) {
    await theme.click();
    await page.getByRole("option", { name: mode, exact: true }).click();
    for (const scheme of ["Neutral", "Soft", "Contrast"]) {
      await palette.click();
      await page.getByRole("option", { name: scheme, exact: true }).click();
      await expect(solid).toHaveCSS("background-color", red);
      await expect(quiet).toHaveCSS("color", red);
    }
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
  const group = page.getByRole("group", { name: "Document actions" });
  const draft = group.getByRole("button", { name: "Save draft" });
  const publish = group.getByRole("button", { name: "Publish" });
  await expect(group).toHaveCSS("border-top-left-radius", "7px");
  await expect(publish).toHaveCSS("border-left-width", "0px");
  const divider = await publish.evaluate((element) => {
    const line = getComputedStyle(element, "::after");
    return { width: line.width, height: Number.parseFloat(line.height) };
  });
  expect(divider.width).toBe("1px");
  expect(divider.height).toBeGreaterThan(0);
  expect(divider.height).toBeLessThan((await publish.boundingBox())!.height);
  await expect(publish).toHaveCSS("border-top-left-radius", "0px");
  const first = (await draft.boundingBox())!;
  const second = (await publish.boundingBox())!;
  expect(first.x + first.width).toBeCloseTo(second.x);
  await draft.focus();
  await page.keyboard.press("Tab");
  await expect(publish).toBeFocused();
  await publish.press("Enter");
  await expect(
    page
      .getByRole("region", { name: "Button group preview" })
      .getByRole("status"),
  ).toHaveCount(0);

  await group.evaluate((element) =>
    element.setAttribute("data-orientation", "vertical"),
  );
  await expect(publish).toHaveCSS("border-top-width", "0px");
  const horizontalDivider = await publish.evaluate((element) => {
    const line = getComputedStyle(element, "::after");
    return { width: Number.parseFloat(line.width), height: line.height };
  });
  expect(horizontalDivider.height).toBe("1px");
  expect(horizontalDivider.width).toBeGreaterThan(0);
  expect(horizontalDivider.width).toBeLessThan(
    (await publish.boundingBox())!.width,
  );
  const top = (await draft.boundingBox())!;
  const bottom = (await publish.boundingBox())!;
  expect(top.y + top.height).toBeCloseTo(bottom.y);
});
