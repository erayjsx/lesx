import { expect, test, type Locator } from "@playwright/test";

async function expectCentered(
  panel: Locator,
  backdrop: Locator,
  width: number,
  height: number,
) {
  const bounds = await panel.boundingBox();
  const backdropBox = await backdrop.boundingBox();
  expect(bounds).not.toBeNull();
  expect(backdropBox).not.toBeNull();
  if (!bounds || !backdropBox) return;
  expect(backdropBox.x).toBe(0);
  expect(backdropBox.y).toBe(0);
  expect(backdropBox.width).toBeGreaterThan(width - 20);
  expect(backdropBox.width).toBeLessThanOrEqual(width);
  expect(backdropBox.height).toBeGreaterThan(height - 20);
  expect(backdropBox.height).toBeLessThanOrEqual(height);
  expect(
    Math.abs(bounds.x + bounds.width / 2 - (backdropBox.x + backdropBox.width / 2)),
  ).toBeLessThan(1);
  expect(
    Math.abs(bounds.y + bounds.height / 2 - (backdropBox.y + backdropBox.height / 2)),
  ).toBeLessThan(1);
}

const examples = [
  {
    slug: "dialog",
    trigger: "Confirm dialog",
    role: "dialog",
    title: "Apply preferences?",
    focused: "Cancel",
  },
  {
    slug: "dialog",
    trigger: "Image dialog",
    role: "dialog",
    title: "LegosX 2.3.3 is here",
    focused: "Close image dialog",
  },
  {
    slug: "command-menu",
    trigger: "Command menu",
    role: "dialog",
    title: "Commands",
    focused: "Search commands",
  },
] as const;

for (const { slug, trigger: triggerName, role, title, focused } of examples) {
  test(`${triggerName} shares the modal surface, motion, and focus flow`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 760 });
    await page.goto(`http://localhost:4322/components/${slug}/`);
    const trigger = page.getByRole("button", {
      name: triggerName,
      exact: true,
    });
    const panel = page.getByRole(role, { name: title });
    const root = page.locator("ui-dialog").filter({ has: trigger });

    await root.evaluate((element) => {
      element.addEventListener("openchangecomplete", (event) => {
        const { value } = (event as CustomEvent<{ value: boolean }>).detail;
        element.setAttribute("data-test-open-complete", String(value));
      });
      const content = element.querySelector(".lesx-dialog")!;
      const trigger = element.querySelector(
        ":is(ui-dialog-trigger, ui-alert-dialog-trigger) > button",
      )!;
      new MutationObserver(() => {
        if (content.hasAttribute("data-ending-style")) {
          element.setAttribute(
            "data-test-exit-duration",
            getComputedStyle(content).transitionDuration,
          );
        }
        if (!content.hasAttribute("data-starting-style")) return;
        const start = content.getBoundingClientRect();
        const origin = trigger.getBoundingClientRect();
        const distance = Math.hypot(
          start.x + start.width / 2 - origin.x - origin.width / 2,
          start.y + start.height / 2 - origin.y - origin.height / 2,
        );
        element.setAttribute("data-test-origin-distance", String(distance));
        element.setAttribute("data-test-start-width", String(start.width));
      }).observe(content, {
        attributes: true,
        attributeFilter: ["data-starting-style", "data-ending-style"],
      });
    });

    await trigger.press("Enter");
    await expect(panel).toBeVisible();
    await expect(root).toHaveAttribute("data-test-open-complete", "true");
    const radius = await panel.evaluate((el) =>
      Number.parseFloat(getComputedStyle(el).borderTopLeftRadius),
    );
    expect(radius).toBeGreaterThanOrEqual(12);
    await expect(panel).toHaveCSS("border-top-width", "1px");
    await expect(panel).toHaveCSS(
      "transition-property",
      "opacity, translate, transform",
    );
    await expect(panel).toHaveCSS("transition-duration", "0.24s, 0.24s, 0.24s");
    await expect(panel).toHaveCSS("opacity", "1");

    await expect(root.locator(".lesx-dialog-backdrop")).toHaveCSS(
      "background-color",
      "rgba(23, 22, 29, 0.55)",
    );
    await expect(panel.locator(":focus")).toHaveAccessibleName(focused);
    const backdrop = root.locator(".lesx-dialog-backdrop");
    await expectCentered(panel, backdrop, 390, 760);
    const bounds = await panel.boundingBox();
    expect(bounds?.width).toBeLessThanOrEqual(358);
    const startWidth = Number(await root.getAttribute("data-test-start-width"));
    expect(startWidth).toBeGreaterThan(0);
    expect(startWidth / bounds!.width).toBeLessThan(1);

    if (triggerName === "Image dialog") {
      await expect(panel).toHaveCSS("padding", "0px");
      const close = panel.getByRole("button", { name: "Close image dialog" });
      await expect(close).toHaveCSS("width", "28px");
      await expect(close).toHaveCSS("height", "28px");
      const icon = close.locator("svg");
      await expect(icon).toHaveCSS("width", "14px");
      const frame = (await close.boundingBox())!;
      const mark = (await icon.boundingBox())!;
      expect(
        Math.abs(mark.x + mark.width / 2 - frame.x - frame.width / 2),
      ).toBeLessThan(1);
      expect(
        Math.abs(mark.y + mark.height / 2 - frame.y - frame.height / 2),
      ).toBeLessThan(1);
      const artwork = panel.getByRole("img", {
        name: "LegosX release artwork",
      });
      await expect(artwork).toHaveAttribute(
        "src",
        /modal-feature\.[^/]+\.png$/,
      );
      await expect
        .poll(() =>
          artwork.evaluate((image: HTMLImageElement) => image.naturalWidth),
        )
        .toBeGreaterThan(0);
    }

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(root).toHaveAttribute("data-test-open-complete", "false");
    await expect(root).toHaveAttribute("data-test-exit-duration", "0.16s");
    await expect(trigger).toBeFocused();

    await page.setViewportSize({ width: 2200, height: 1100 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await trigger.click();
    await expect(panel).toHaveCSS("transition-duration", "0s");
    await expect(root.locator(".lesx-dialog-backdrop")).toHaveCSS(
      "transition-duration",
      "0s",
    );
    await expect(root).toHaveAttribute("data-test-open-complete", "true");
    await expectCentered(panel, backdrop, 2200, 1100);
    if (slug === "command-menu") {
      await panel
        .getByRole("combobox", { name: "Search commands" })
        .fill("Dialog");
      await expect(panel.getByRole("option", { name: /Dialog/ })).toBeVisible();
      await panel.getByRole("button", { name: "Close commands" }).click();
    } else {
      await panel.getByRole("button", { name: focused }).click();
    }
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  });
}

test("presentation=auto opens a bottom sheet on phones", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 760 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto("http://localhost:4322/components/dialog/");
  await page.getByRole("button", { name: "Confirm dialog", exact: true }).tap();
  const panel = page.getByRole("dialog", { name: "Apply preferences?" });
  await expect(panel).toHaveAttribute("data-presentation", "sheet");
  const handle = await panel.evaluate((el) => {
    const pseudo = getComputedStyle(el, "::before");
    return {
      content: pseudo.content,
      width: Number.parseFloat(pseudo.width),
      height: Number.parseFloat(pseudo.height),
    };
  });
  expect(handle.width).toBeGreaterThan(20);
  expect(handle.height).toBeGreaterThan(0);
  await expect
    .poll(async () => {
      const box = (await panel.boundingBox())!;
      return [box.x, box.width, Math.round(box.y + box.height)];
    })
    .toEqual([0, 390, 760]);
  await context.close();
});
