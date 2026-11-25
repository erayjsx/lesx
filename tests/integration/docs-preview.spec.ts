import { expect, test } from "@playwright/test";

const docs = "http://localhost:4322";

test("Docs appearance applies across pages and to the live examples", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(`${docs}/components/button/`);
  await page.setViewportSize({ width: 1600, height: 900 });
  const preview = page.getByRole("region", { name: "Button preview" });
  const usage = page.locator(".expressive-code pre");
  await expect(page.locator(".expressive-code")).toHaveCSS("filter", "none");
  const article = page.locator('[data-slot="docs"] > .main');
  await expect(article).toHaveCSS("max-width", "608px");
  await expect(
    page.getByRole("heading", { name: "Button", level: 1 }),
  ).toHaveCSS("text-align", "start");
  const theme = page.getByRole("combobox", { name: "Theme" });
  const scheme = page.getByRole("combobox", { name: "Color scheme" });
  const save = preview.getByRole("button", { name: "Save preferences" });

  const search = page.getByRole("button", { name: "Search", exact: true });
  const github = page.getByRole("link", { name: "GitHub", exact: true });
  await expect(page.locator(".container-sidebar")).toHaveCSS(
    "margin-left",
    "0px",
  );
  await expect(page.locator(".container-sidebar")).toHaveCSS(
    "margin-right",
    "0px",
  );
  await expect(search.locator("svg")).toHaveCSS("width", "16px");
  for (const control of [search, github, theme, scheme]) {
    await expect(control).toHaveClass(/\blesx-button\b/);
    await expect(control).toHaveCSS("border-top-left-radius", "7px");
    await expect(control).toHaveCSS("width", "40px");
  }
  await expect(search.locator(":scope > kbd")).toBeHidden();
  await search.click();
  await expect(page.getByRole("dialog", { name: "Search" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Search" })).toBeHidden();

  await theme.click();
  await page.getByRole("option", { name: "Light", exact: true }).click();
  await expect(preview).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(usage).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await theme.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await theme.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await theme.click();
  await page.getByRole("option", { name: "Dark", exact: true }).click();
  await expect(preview).toHaveCSS("background-color", "rgb(34, 33, 44)");
  await expect(usage).toHaveCSS("background-color", "rgb(34, 33, 44)");
  await scheme.click();
  await page.getByRole("option", { name: "Soft" }).click();
  await expect(save).toHaveCSS("background-color", "rgb(219, 215, 231)");
  await expect(usage).toHaveCSS("background-color", "rgb(46, 43, 56)");

  await save.press("Enter");
  await expect(save).not.toHaveAttribute("aria-busy", "true");
  await expect(preview.getByRole("status")).toHaveCount(0);

  await page.goto(`${docs}/customization/colors/`);
  await expect(theme).toHaveText("Dark");
  await expect(scheme).toHaveText("Soft");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("font-family", /Allo/);
  const fonts = await page.evaluate(() => document.fonts.load("400 16px Allo"));
  expect(fonts).not.toHaveLength(0);

  await page.emulateMedia({ colorScheme: "light" });
  await theme.click();
  await page.getByRole("option", { name: "System" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.setViewportSize({ width: 320, height: 800 });
  await scheme.click();
  await page.getByRole("option", { name: "Contrast", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-docs-palette",
    "contrast",
  );
  expect(
    await scheme.evaluate((element) => element.getBoundingClientRect().right),
  ).toBeLessThanOrEqual(320);
  expect(errors).toEqual([]);
});

test("Docs form preview resets the demo controls", async ({ page }) => {
  await page.goto(`${docs}/guides/example/`);
  const preview = page.getByRole("region", { name: "Form controls preview" });
  const email = preview.getByRole("textbox", { name: "Email" });
  const message = preview.getByRole("textbox", { name: "Message" });
  const checkbox = preview.getByRole("checkbox", { name: "Receive updates" });
  const alerts = preview.getByRole("switch", { name: "Enable alerts" });

  await email.fill("hello@example.com");
  await message.fill("Hello Lesx");
  await checkbox.press("Space");
  await alerts.press("Space");
  await expect(checkbox).toBeChecked();
  await expect(alerts).toBeChecked();

  await preview.getByRole("button", { name: "Reset form" }).press("Enter");
  await expect(email).toHaveValue("");
  await expect(message).toHaveValue("");
  await expect(checkbox).not.toBeChecked();
  await expect(alerts).not.toBeChecked();
});

test("Components lists the catalog and opens dedicated previews", async ({
  page,
}) => {
  await page.goto(`${docs}/components/button/`);
  const accordionLink = page
    .locator(".container-sidebar")
    .getByRole("link", { name: "Accordion", exact: true });
  await expect(accordionLink).toHaveAttribute("href", "/components/accordion/");
  await accordionLink.click();
  await expect(
    page.getByRole("heading", { name: "Accordion", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Install", level: 2 }),
  ).toBeVisible();
  const shipping = page.getByRole("button", { name: "Shipping details" });
  await expect(shipping).toHaveAttribute("data-slot", "accordion-trigger");
  await shipping.press("Enter");
  await expect(
    page
      .getByRole("tabpanel", { name: "Preview" })
      .getByText("Standard shipping takes three business days.", {
        exact: true,
      }),
  ).toBeVisible();
  await expect(page.locator("ui-carousel")).toHaveCount(0);
});

test("component details use Lesx Tabs and copy the selected install command and example", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(`${docs}/components/button/`);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Install",
    "Preview",
    "Variants and sizes",
  ]);

  const install = page.getByRole("tablist", { name: "Package manager" });
  const bun = install.getByRole("tab", { name: "Bun" });
  const npm = install.getByRole("tab", { name: "npm", exact: true });
  await expect(bun).toHaveAttribute("aria-selected", "true");
  await bun.press("ArrowRight");
  await expect(npm).toHaveAttribute("aria-selected", "true");
  await expect(npm).toHaveCSS("text-decoration-line", "none");
  await expect(npm).toHaveCSS("min-height", "28px");
  const indicator = install.locator(".lesx-tabs-indicator");
  await expect(indicator).toHaveCSS(
    "transition-property",
    "top, left, width, height",
  );
  await page.getByRole("button", { name: "Copy npm install command" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("npm install lesx");

  const example = page.getByRole("tablist", { name: "Component example" });
  const preview = page.getByRole("region", { name: "Button preview" });
  await expect(preview).toBeVisible();
  const codeTab = example.getByRole("tab", { name: "Code" });
  await expect(codeTab).toHaveCSS("min-height", "28px");
  await codeTab.click();
  await expect(preview).toBeHidden();
  const code = page.getByRole("tabpanel", { name: "Code" });
  await code.getByRole("button", { name: "Copy to clipboard" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain('import { Button } from "lesx/react/button";');
  await example.getByRole("tab", { name: "Preview" }).click();
  await expect(preview).toBeVisible();
});
