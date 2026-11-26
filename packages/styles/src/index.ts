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
  document.addEventListener(
    "pointerdown",
    (event) => {
      lastPoint = { x: event.clientX, y: event.clientY };
    },
    { capture: true, passive: true },
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        !event.metaKey &&
        !event.ctrlKey &&
        event.key !== "Enter" &&
        event.key !== " " &&
        event.key !== "Spacebar"
      ) {
        return;
      }
      const focused = document.activeElement;
      if (!(focused instanceof HTMLElement) || focused === document.body) return;
      const box = focused.getBoundingClientRect();
      lastPoint = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    },
    { capture: true, passive: true },
  );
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

const glyph = (d: string, size = 16) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

/** The command menu's built-in chrome, shared by every framework. */
export const commandSearchIcon = glyph('<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>', 20);
export const commandFooter = `<span class="lesx-command-hint"><kbd class="lesx-kbd">${glyph('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>', 12)}</kbd><kbd class="lesx-kbd">${glyph('<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>', 12)}</kbd> Navigate</span><span class="lesx-command-hint"><kbd class="lesx-kbd">${glyph('<polyline points="9 10 4 15 9 20"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>', 12)}</kbd> Open</span>`;

/** The sidebar's built-in collapse toggle and its icon, shared by every framework. */
export const sidebarToggleClass = buttonClass({ variant: "quiet" }, "lesx-icon-button lesx-sidebar-toggle");
export const sidebarToggleIcon = glyph('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>');
export const sidebarTooltipClass = "lesx-tooltip lesx-sidebar-tooltip";
