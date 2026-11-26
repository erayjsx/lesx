import { expect, test } from "@playwright/test";

for (const [index, framework] of ["React", "Vue", "Svelte", "Web"].entries()) {
  test(`${framework} renders Avatar, Alert, Progress, Separator, Kbd, and Breadcrumb`, async ({
    page,
  }) => {
    await page.goto(`http://localhost:${4173 + index}`);

    const team = page.getByRole("group", { name: "Team members" });
    await expect(team).toBeVisible();
    const ada = team.getByRole("img", { name: "Ada Lovelace" });
    const grace = team.getByRole("img", { name: "Grace Hopper" });
    await expect(ada).toHaveText("AL");
    await expect(ada).toHaveAttribute("data-status", "online");
    await expect(grace).toHaveText("GH");
    await expect(grace).toHaveAttribute("data-shape", "square");
    await expect(grace).toHaveCSS("width", "44px");

    const alert = page.getByRole("alert");
    await expect(alert).toBeVisible();
    await expect(alert).toHaveAttribute("data-tone", "warning");
    await expect(alert).toContainText("Scheduled maintenance");
    await expect(alert).toContainText("Systems will be briefly offline at midnight.");

    const progress = page.getByRole("progressbar", { name: "Upload progress" });
    await expect(progress).toHaveAttribute("aria-valuemin", "0");
    await expect(progress).toHaveAttribute("aria-valuemax", "100");
    await expect(progress).toHaveAttribute("aria-valuenow", "65");
    await expect(progress.locator(".lesx-progress-bar")).toBeVisible();

    const separator = page.getByRole("separator");
    await expect(separator).toHaveAttribute("aria-orientation", "horizontal");
    await expect(separator).toHaveText("or");

    const kbds = page.locator("kbd.lesx-kbd");
    await expect(kbds).toHaveCount(2);
    await expect(kbds.nth(0)).toHaveText("⌘");
    await expect(kbds.nth(1)).toHaveText("K");
    await expect(kbds.nth(0)).toHaveCSS("height", "24px");

    const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(breadcrumb.getByRole("link", { name: "Home" })).toBeVisible();
    const current = breadcrumb.locator('[aria-current="page"]');
    await expect(current).toHaveText("Settings");

    const slider = page.getByRole("slider", { name: "Volume" });
    await expect(slider).toHaveValue("40");
    await slider.focus();
    await slider.press("ArrowRight");
    await expect(slider).toHaveValue("41");

    const spinner = page.getByRole("status", { name: "Syncing" });
    await expect(spinner).toBeVisible();
    await expect(spinner).toHaveAttribute("data-tone", "primary");
  });
}
