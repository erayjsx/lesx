import { expect, test } from "@playwright/test";

const docs = "http://localhost:4322/components";

test("catalog navigation, choice, and overlay components work", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));

  await page.goto(`${docs}/accordion/`);
  await page.getByRole("button", { name: "Shipping details" }).press("Enter");
  await expect(
    page
      .getByRole("tabpanel", { name: "Preview" })
      .getByText("Standard shipping takes three business days.", { exact: true }),
  ).toBeVisible();

  await page.goto(`${docs}/tabs/`);
  await page.getByRole("tab", { name: "History" }).click();
  await expect(page.getByRole("tabpanel", { name: "History" })).toHaveText(
    "No previous orders.",
  );

  await page.goto(`${docs}/pagination/`);
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(
    page.getByRole("button", { name: "2", exact: true }),
  ).toHaveAttribute("aria-current", "page");

  await page.goto(`${docs}/select/`);
  const role = page.getByRole("combobox", { name: "Account role" });
  await role.click();
  await page.getByRole("option", { name: "Editor" }).click();
  await expect(role).toContainText("Editor");

  await page.goto(`${docs}/combobox/`);
  const country = page.getByRole("combobox", { name: "Country" });
  await country.fill("Jap");
  await page.getByRole("option", { name: "Japan" }).click();
  await expect(country).toHaveValue("Japan");

  await page.goto(`${docs}/menu/`);
  await page.getByRole("button", { name: "Account actions" }).click();
  await expect(page.getByRole("menuitem", { name: "Settings" })).toBeVisible();
  await page.keyboard.press("Escape");

  await page.goto(`${docs}/tooltip/`);
  await page.getByRole("button", { name: "Tooltip", exact: true }).hover();
  await expect(page.getByRole("tooltip")).toHaveText(
    "This action is available from Settings.",
  );

  await page.goto(`${docs}/toast/`);
  await page.getByRole("button", { name: "Show toast" }).click();
  await expect(
    page.getByText("Your changes are ready to use.", { exact: true }),
  ).toBeVisible();

  expect(errors).toEqual([]);
});

test("catalog renders data, table sorting, route progress, and scroll shadow", async ({
  page,
}) => {
  await page.goto(`${docs}/table/`);
  const table = page.locator("lesx-table table").first();
  const requests = table.getByRole("columnheader", { name: "Requests" });
  const first = table.locator("tbody tr").first();
  await requests.getByRole("button").click();
  await expect(requests).toHaveAttribute("aria-sort", "ascending");
  await expect(first).toContainText("Support");
  await requests.getByRole("button").click();
  await expect(requests).toHaveAttribute("aria-sort", "descending");
  await expect(first).toContainText("Design");

  await page.goto(`${docs}/route-progress/`);
  const progress = page.locator("lesx-route-progress");
  await page.getByRole("button", { name: "Simulate navigation" }).click();
  await expect(progress).toBeVisible();
  await expect(progress).toBeHidden();

  await page.goto(`${docs}/scroll-shadow/`);
  const scroller = page.locator("ui-scroll-area");
  await expect(scroller).toHaveAttribute("data-overflow-y", "");
  await expect(scroller.locator(".lesx-scroll-shadow-edge--end")).toHaveCSS(
    "opacity",
    "1",
  );
});
