import { expect, test } from "@playwright/test";

const docs = "http://localhost:4322";

test("Docs appearance applies across pages and to the live examples", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(`${docs}/components/button/`);
  await page.setViewportSize({ width: 1600, height: 900 });

  const preview = page.getByRole("region", { name: "Button usage" });
  await expect(preview).toBeVisible();
  await expect(page.locator(".expressive-code").first()).toHaveCSS(
    "filter",
    "none",
  );
  await expect(
    page.getByRole("heading", { name: "Button", level: 1 }),
  ).toHaveCSS("text-align", "start");

  const search = page.getByRole("button", { name: "Search", exact: true });
  await search.click();
  await expect(page.getByRole("dialog", { name: "Search" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Search" })).toBeHidden();

  const themeToggle = page.locator("[data-theme-toggle]");
  while ((await page.locator("html").getAttribute("data-lesx-theme")) !== "light") {
    await themeToggle.click();
  }
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  while ((await page.locator("html").getAttribute("data-lesx-theme")) !== "dark") {
    await themeToggle.click();
  }
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  const appearanceTrigger = page.getByRole("button", {
    name: "Colors and radius",
  });
  await appearanceTrigger.click();
  await page.locator('button[data-palette="violet"]').click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-docs-palette",
    "violet",
  );
  await page.keyboard.press("Escape");

  await page.goto(`${docs}/customization/colors/`);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute(
    "data-docs-palette",
    "violet",
  );
  await expect(page.locator("body")).toHaveCSS("font-family", /Allo/);
  expect(errors).toEqual([]);
});

test("Docs form previews work interactively", async ({ page }) => {
  await page.goto(`${docs}/components/checkbox/`);
  const checkbox = page.getByRole("checkbox").first();
  await checkbox.focus();
  await checkbox.press("Space");
  await expect(checkbox).toBeChecked();

  await page.goto(`${docs}/components/switch/`);
  const toggle = page.getByRole("switch").first();
  const initial = await toggle.getAttribute("aria-checked");
  await toggle.focus();
  await toggle.press("Space");
  await expect(toggle).toHaveAttribute(
    "aria-checked",
    initial === "true" ? "false" : "true",
  );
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
    "Usage",
    "Variants",
    "Sizes",
    "Disabled",
    "Props",
  ]);

  const install = page.getByRole("tablist", { name: "Package manager" });
  const bun = install.getByRole("tab", { name: "Bun" });
  const npm = install.getByRole("tab", { name: "npm", exact: true });
  await expect(bun).toHaveAttribute("aria-selected", "true");
  await bun.press("ArrowRight");
  await expect(npm).toHaveAttribute("aria-selected", "true");
  await expect(npm).toHaveCSS("text-decoration-line", "none");
  await expect(npm).toHaveCSS("min-height", "32px");
  const indicator = install.locator(".lesx-tabs-indicator");
  await expect(indicator).toHaveCSS(
    "transition-property",
    "top, left, width, height",
  );
  await page.getByRole("button", { name: "Copy npm install command" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("npm install lesx-ui");

  const example = page.getByRole("tablist", { name: "Button usage" });
  const preview = page.getByRole("region", { name: "Button usage" });
  await expect(preview).toBeVisible();
  const codeTab = example.getByRole("tab", { name: "Code" });
  await expect(codeTab).toHaveCSS("min-height", "32px");
  await codeTab.click();
  await expect(preview).toBeHidden();
  await example.getByRole("tab", { name: "Preview" }).click();
  await expect(preview).toBeVisible();
});
