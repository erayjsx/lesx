import { expect, test } from "@playwright/test";

for (const [index, framework] of ["React", "Vue", "Svelte", "Web"].entries()) {
  test(`${framework} renders styled, keyboard-accessible form controls`, async ({
    page,
  }) => {
    await page.goto(`http://localhost:${4173 + index}`);
    const checkbox = page.getByRole("checkbox", { name: "Receive updates" });
    const reset = page.getByRole("button", { name: "Reset preferences" });

    await checkbox.focus();
    await expect(checkbox).toHaveCSS("outline-style", "solid");
    await checkbox.press("Space");
    await expect(checkbox).toBeChecked();
    expect(
      await page
        .locator("form")
        .evaluate((form: HTMLFormElement) => new FormData(form).get("updates")),
    ).toBe("on");
    await reset.press("Enter");
    await expect(checkbox).not.toBeChecked();

    await expect(reset).toHaveCSS("min-height", "40px");
    await expect(reset).toHaveCSS("border-top-width", "1px");
    await page
      .locator("form")
      .evaluate((form) => form.setAttribute("data-lesx-theme", "dark"));
    await expect(reset).toHaveCSS("color", "rgb(244, 243, 248)");
  });

  test(`${framework} labels, submits, and resets added fields`, async ({
    page,
  }) => {
    await page.goto(`http://localhost:${4173 + index}`);
    const email = page.getByRole("textbox", { name: "Email" });
    const message = page.getByRole("textbox", { name: "Message" });
    const alerts = page.getByRole("switch", { name: "Enable alerts" });

    await expect(email).toHaveCSS("min-height", "40px");
    await email.fill("lesx@example.com");
    await message.fill("Line one\nLine two");
    await expect(email).toHaveCSS("min-height", "54px");
    await expect(message).toHaveCSS("resize", "vertical");
    await alerts.press("Space");
    await expect(alerts).toBeChecked();

    const delivery = page.getByRole("radiogroup", { name: "Delivery speed" });
    const standard = delivery.getByRole("radio", { name: "Standard" });
    const express = delivery.getByRole("radio", { name: "Express" });
    await expect(standard).toBeChecked();
    await standard.press("ArrowDown");
    await expect(express).toBeChecked();
    await expect(express).toBeFocused();

    const values = await page
      .locator("form")
      .evaluate((form: HTMLFormElement) =>
        Object.fromEntries(new FormData(form)),
      );
    expect(values).toEqual({
      email: "lesx@example.com",
      message: "Line one\nLine two",
      alerts: "on",
      delivery: "express",
    });

    await page
      .getByRole("button", { name: "Reset preferences" })
      .press("Enter");
    await expect(email).toHaveValue("");
    await expect(message).toHaveValue("");
    await expect(alerts).not.toBeChecked();
    await expect(standard).toBeChecked();
  });

  test(`${framework} renders the expanded catalog`, async ({ page }) => {
    await page.goto(`http://localhost:${4173 + index}`);
    const group = page.getByRole("group", { name: "Item actions" });
    const icon = group.getByRole("button", { name: "Select item" });
    await expect(icon).toHaveCSS("width", "28px");
    await expect(icon).toHaveCSS("height", "28px");
    await icon.focus();
    await page.keyboard.press("Tab");
    await expect(
      group.getByRole("button", { name: "Remove item" }),
    ).toBeFocused();
    const tabs = page.getByRole("tablist", { name: "Delivery views" });
    const overview = tabs.getByRole("tab", { name: "Overview" });
    await expect(overview).toHaveCSS("min-height", "40px");
    await overview.press("ArrowRight");
    await expect(tabs.getByRole("tab", { name: "Schedule" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(
      page.getByRole("tabpanel", { name: "Schedule" }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Delivery information" })
      .press("Enter");
    await expect(page.getByText("Ships within three days.")).toBeVisible();
    await expect(
      page.getByRole("img", { name: "Delivery chart" }).locator("canvas"),
    ).toBeVisible();
  });
}
