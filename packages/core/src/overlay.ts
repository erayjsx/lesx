import type { ControlSize } from "./form.js";

export const accordionVariants = ["bordered", "ghost", "separated"] as const;
export type AccordionVariant = (typeof accordionVariants)[number];

export interface AccordionAppearance {
  size?: ControlSize;
  variant?: AccordionVariant;
}

export interface ComboboxInputAppearance {
  size?: ControlSize;
  invalid?: boolean;
}

export const menuItemTones = ["default", "danger"] as const;
export type MenuItemTone = (typeof menuItemTones)[number];

export interface MenuItemAppearance {
  tone?: MenuItemTone;
}

export const tooltipVariants = ["default", "surface"] as const;
export type TooltipVariant = (typeof tooltipVariants)[number];

export interface TooltipContentAppearance {
  size?: "sm" | "md";
  variant?: TooltipVariant;
}

export const paginationVariants = ["default", "outline"] as const;
export type PaginationVariant = (typeof paginationVariants)[number];

export interface PaginationAppearance {
  size?: ControlSize;
  variant?: PaginationVariant;
}

export interface AlertDialogContentAppearance {
  size?: ControlSize;
}
