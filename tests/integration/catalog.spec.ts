import { expect, test } from "@playwright/test";

const catalog = "http://localhost:4322/guides/component-catalog/";

test("catalog navigation, choice, and overlay components work", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(catalog);

  await page.getByRole("button", { name: "Shipping details" }).press("Enter");
  await expect(
    page.getByText("Standard shipping takes three business days."),
  ).toBeVisible();
  await page.getByRole("tab", { name: "History" }).click();
  await expect(page.getByRole("tabpanel", { name: "History" })).toHaveText(
    "No previous orders.",
  );
  await page.getByRole("button", { name: "Next collection" }).click();
  await expect(page.locator("ui-carousel-item[data-active]")).toContainText(
    "Travel",
  );
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(
    page.getByRole("button", { name: "2", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  const role = page.getByRole("combobox", { name: "Account role" });
  await role.click();
  await page.getByRole("option", { name: "Editor" }).click();
  await expect(role).toContainText("Editor");

  const country = page.getByRole("combobox", { name: "Country" });
  await country.fill("Jap");
  await page.getByRole("option", { name: "Japan" }).click();
  await expect(country).toHaveValue("Japan");

  await page.getByRole("button", { name: "Account actions" }).click();
  await expect(page.getByRole("menuitem", { name: "Settings" })).toBeVisible();
  await page.keyboard.press("Escape");
  await page
    .getByText("Right-click or press Shift+F10")
    .click({ button: "right" });
  await expect(page.getByRole("menuitem", { name: "Copy" })).toBeVisible();
  await page.keyboard.press("Escape");

  const confirm = page.getByRole("button", { name: "Confirm dialog" });
  await confirm.click();
  const dialog = page.getByRole("alertdialog", { name: "Apply preferences?" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();
  await expect(confirm).toBeFocused();

  await page.getByRole("button", { name: "Image dialog" }).click();
  await expect(
    page.getByRole("dialog", { name: "LegosX 2.3.3 is here" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Close image dialog" }).click();
  await expect(
    page.getByRole("dialog", { name: "LegosX 2.3.3 is here" }),
  ).toBeHidden();

  await page.getByRole("button", { name: "Command menu" }).click();
  await expect(page.getByRole("dialog", { name: "Commands" })).toBeVisible();
  await page.getByRole("button", { name: "Close commands" }).click();
  await expect(page.getByRole("dialog", { name: "Commands" })).toBeHidden();

  await page.getByRole("button", { name: "Popup" }).click();
  await expect(page.getByRole("dialog", { name: "Newsletter" })).toBeVisible();
  await page.getByRole("button", { name: "Close newsletter" }).click();

  await page.getByRole("button", { name: "Mobile menu" }).click();
  await expect(page.getByText("Workspace menu")).toBeVisible();
  await page.getByRole("button", { name: "Close menu", exact: true }).click();

  await page.getByRole("button", { name: "Tooltip", exact: true }).hover();
  await expect(page.getByRole("tooltip")).toHaveText(
    "This action is available from Settings.",
  );

  await page.getByRole("button", { name: "Add toast" }).click();
  await expect(page.getByText("Your changes are ready to use.")).toBeVisible();
  expect(errors).toEqual([]);
});

test("catalog renders the chart, sorts data and resets route progress", async ({
  page,
}) => {
  await page.goto(catalog);
  await expect(
    page.getByRole("navigation", { name: "Example navigation" }),
  ).toBeVisible();
  await expect(
    page.getByRole("complementary", { name: "Example sidebar" }),
  ).toBeVisible();
  await expect(page.locator(".lesx-card .lesx-badge")).toHaveText("Active");
  await expect(page.locator(".lesx-skeleton")).toHaveCount(2);

  const chart = page.getByRole("img", { name: /Requests by month/ });
  await expect(chart.locator("canvas")).toBeVisible();

  const table = page.getByRole("table", { name: "Monthly usage" });
  const requests = table.getByRole("columnheader", { name: "Requests" });
  const first = table.locator("tbody tr").first();
  await requests.getByRole("button").click();
  await expect(requests).toHaveAttribute("aria-sort", "ascending");
  await expect(first).toContainText("Support");
  await requests.getByRole("button").click();
  await expect(requests).toHaveAttribute("aria-sort", "descending");
  await expect(first).toContainText("Design");

  const progress = page.locator("lesx-route-progress");
  await page.getByRole("button", { name: "Simulate navigation" }).click();
  await expect(progress).toBeVisible();
  await expect(progress).toBeHidden();

  const scroller = page.locator("ui-scroll-area");
  await expect(scroller).toHaveAttribute("data-overflow-y", "");
  await expect(scroller.locator(".lesx-scroll-shadow-edge--end")).toHaveCSS(
    "opacity",
    "1",
  );
});
