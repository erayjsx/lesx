import { buttonDefaults, type ButtonAppearance } from "@lesx/core";
import { recipe } from "./engine/recipe.js";

export { recipe };

export const buttonClass = recipe({
  base: "lesx-button",
  variants: {
    variant: {
      primary: "lesx-button--primary",
      quiet: "lesx-button--quiet",
      danger: "lesx-button--danger",
      "danger-quiet": "lesx-button--danger-quiet",
      outline: "lesx-button--outline",
    } satisfies Record<NonNullable<ButtonAppearance["variant"]>, string>,
    size: {
      sm: "lesx-button--sm",
      md: "lesx-button--md",
      lg: "lesx-button--lg",
    } satisfies Record<NonNullable<ButtonAppearance["size"]>, string>,
  },
  defaultVariants: buttonDefaults,
});

export function setDialogOrigin(
  panel: HTMLElement,
  trigger: HTMLElement,
): void {
  const bounds = trigger.getBoundingClientRect();
  panel.style.setProperty(
    "--lesx-dialog-origin-x",
    `${bounds.left + bounds.width / 2}px`,
  );
  panel.style.setProperty(
    "--lesx-dialog-origin-y",
    `${bounds.top + bounds.height / 2}px`,
  );
  panel.style.setProperty("--lesx-dialog-start-scale", "0.10");
}

let lastPoint: { x: number; y: number } | null = null;
let watching = false;

/**
 * Make every `.lesx-dialog` grow out of where it was opened from and shrink back there:
 * the pointer position for a click or tap, or the focused control for the keyboard.
 * Idempotent; each framework's dialog module calls it on import.
 */
export function watchDialogOrigins(): void {
  if (watching || typeof document === "undefined") return;
  watching = true;
  document.addEventListener("pointerdown", (event) => {
    lastPoint = { x: event.clientX, y: event.clientY };
  }, true);
  document.addEventListener("keydown", () => {
    const focused = document.activeElement;
    if (!(focused instanceof HTMLElement) || focused === document.body) return;
    const box = focused.getBoundingClientRect();
    lastPoint = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }, true);
  // Observer callbacks run before the next paint, so the origin is set before the
  // starting frame is drawn.
  new MutationObserver((records) => {
    for (const { target } of records) {
      const panel = target as HTMLElement;
      if (!lastPoint || !panel.hasAttribute("data-starting-style")) continue;
      if (!panel.matches(".lesx-dialog, .lesx-command-panel, [data-slot=dialog-content], [data-slot=alert-dialog-content]")) continue;
      panel.style.setProperty("--lesx-dialog-origin-x", `${lastPoint.x}px`);
      panel.style.setProperty("--lesx-dialog-origin-y", `${lastPoint.y}px`);
      panel.style.setProperty("--lesx-dialog-start-scale", "0.10");
    }
  }).observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ["data-starting-style"],
  });
}

/** The dialog's close (X) button: class and glyph, shared by every framework wrapper. */
export const dialogCloseClass = buttonClass(
  { variant: "quiet", size: "sm" },
  "lesx-icon-button lesx-dialog-close",
);
/** Classes the Toaster gives each toast's buttons. */
export const toastCancelClass = buttonClass({ variant: "quiet", size: "sm" });
export const toastActionClass = buttonClass({ size: "sm" });
export const toastCloseClass = buttonClass({ variant: "quiet", size: "sm" }, "lesx-icon-button lesx-toast-close");
/** The popup's close (X) button class; it uses the same glyph as the dialog. */
export const popupCloseClass = buttonClass(
  { variant: "quiet", size: "sm" },
  "lesx-icon-button lesx-popup-close",
);
export const dialogCloseIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
