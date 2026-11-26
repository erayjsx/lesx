import { expect, test } from "@playwright/test";
import type { ChartElement } from "../../packages/web/src/chart.js";

test("choropleth distinguishes missing coverage from a measured zero", async ({
  page,
}) => {
  await page.goto("http://localhost:4322/charts/choropleth/");
  const map = page.getByRole("img", {
    name: /Delivery coverage in Central Europe/,
  });
  await map.scrollIntoViewIfNeeded();
  await expect(
    map.locator("svg text").getByText("100%", { exact: true }),
  ).toBeVisible();
  const regions = map.locator("svg path.choroplethlocation");
  await expect(regions).toHaveCount(6);
  expect(
    new Set(
      await regions.evaluateAll((paths) =>
        paths.map((path) => getComputedStyle(path).fill),
      ),
    ).size,
  ).toBe(6);

  await map.evaluate((element: ChartElement) => {
    element.addEventListener("chart-select", (event) => {
      element.dataset.selection = JSON.stringify((event as CustomEvent).detail);
    });
    const data = element.data!;
    element.data = { ...data, values: [0, ...data.values!.slice(1)] };
  });
  const tooltip = map.locator("svg .hovertext");
  const hungary = (await regions.first().boundingBox())!;
  await page.mouse.move(
    hungary.x + hungary.width / 2,
    hungary.y + hungary.height / 2,
  );
  await expect(tooltip).toHaveText("HungaryNo data");
  await page.mouse.down();
  await page.mouse.up();
  await expect(map).not.toHaveAttribute("data-selection");

  const germany = (await regions.nth(1).boundingBox())!;
  await page.mouse.move(
    germany.x + germany.width / 2,
    germany.y + germany.height / 2,
  );
  await expect(tooltip).toHaveText("Germany0%");
  await page.mouse.down();
  await page.mouse.up();
  await expect(map).toHaveAttribute(
    "data-selection",
    JSON.stringify({ name: "Germany", value: 0, index: 0, series: "" }),
  );
});

test("globe draws geographic points and rotates by keyboard and pointer", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto("http://localhost:4322/charts/globe/");
  const globe = page.getByRole("group", { name: /Data centers in Istanbul/ });
  await globe.scrollIntoViewIfNeeded();
  await expect(globe.locator("svg path.point")).toHaveCount(5);
  const connections = globe.locator("svg .scattergeo path.js-line");
  await expect(connections).toHaveAttribute("d", /^M.+M/);
  const controls = globe.getByRole("group", { name: /Globe controls/ });
  const coast = globe.locator("svg .geolayer .layer.coastlines path");
  const initial = await coast.getAttribute("d");
  await controls.press("ArrowUp");
  await expect(coast).not.toHaveAttribute("d", initial!);

  const afterKey = await coast.getAttribute("d");
  const bounds = (await controls.boundingBox())!;
  await page.mouse.move(
    bounds.x + bounds.width / 2 + 60,
    bounds.y + bounds.height / 2 + 30,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width / 2 - 60,
    bounds.y + bounds.height / 2 + 30,
    { steps: 12 },
  );
  await page.mouse.up();
  await expect(coast).not.toHaveAttribute("d", afterKey!);
  await globe.evaluate((element: ChartElement) => {
    const data = element.data!;
    element.data = {
      ...data,
      globe: { ...data.globe, connections: [["Istanbul", "Unknown"]] },
    };
  });
  await expect(connections).toHaveCount(0);
  await expect(globe.locator("svg path.point")).toHaveCount(5);
  expect(errors).toEqual([]);
});

test("line charts can connect missing measurements and restore gaps", async ({
  page,
}) => {
  await page.goto("http://localhost:4322/charts/line-chart/");
  const chart = page.getByRole("img", {
    name: "Daily requests with no Wednesday measurement",
  });
  await chart.scrollIntoViewIfNeeded();
  await chart.evaluate((element: ChartElement) => {
    element.data = {
      ...element.data!,
      renderer: "svg",
      colors: ["#123456"],
      animation: false,
    };
  });

  const line = chart.locator('path[fill="none"][stroke="#123456"]');
  await expect(line).toHaveAttribute("d", /^M[^M]+M[^M]+$/);

  await chart.evaluate((element: ChartElement) => {
    element.data = { ...element.data!, connectNulls: true };
  });
  await expect(line).toHaveAttribute("d", /^M[^M]+$/);

  await chart.evaluate((element: ChartElement) => {
    const { connectNulls, ...data } = element.data!;
    element.data = data;
  });
  await expect(line).toHaveAttribute("d", /^M[^M]+M[^M]+$/);
});
