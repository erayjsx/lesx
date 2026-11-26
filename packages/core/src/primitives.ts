import type { ControlSize } from "./form.js";

export const avatarSizes = ["xs", "sm", "md", "lg", "xl"] as const;
export type AvatarSize = (typeof avatarSizes)[number];

export const avatarShapes = ["circle", "square"] as const;
export type AvatarShape = (typeof avatarShapes)[number];

export const avatarStatuses = ["online", "offline", "busy", "away"] as const;
export type AvatarStatus = (typeof avatarStatuses)[number];

export interface AvatarOptions {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
}

export const alertTones = [
  "neutral",
  "info",
  "success",
  "warning",
  "danger",
] as const;
export type AlertTone = (typeof alertTones)[number];

export const alertVariants = ["subtle", "outline", "solid"] as const;
export type AlertVariant = (typeof alertVariants)[number];

export interface AlertOptions {
  tone?: AlertTone;
  variant?: AlertVariant;
  title?: string;
}

export const progressTones = [
  "primary",
  "success",
  "warning",
  "danger",
] as const;
export type ProgressTone = (typeof progressTones)[number];

export interface ProgressOptions {
  /** Current value between 0 and `max`. Omit or pass `null` for indeterminate. */
  value?: number | null;
  max?: number;
  size?: ControlSize;
  tone?: ProgressTone;
}

export function progressPercent(
  value: number | null | undefined,
  max = 100,
): number | undefined {
  if (value == null || !Number.isFinite(value) || max <= 0) return undefined;
  return Math.max(0, Math.min(100, (value / max) * 100));
}

export const separatorOrientations = ["horizontal", "vertical"] as const;
export type SeparatorOrientation = (typeof separatorOrientations)[number];

export interface SeparatorOptions {
  orientation?: SeparatorOrientation;
  decorative?: boolean;
  label?: string;
}

export interface KbdOptions {
  size?: ControlSize;
}

export const breadcrumbSeparators = ["chevron", "slash"] as const;
export type BreadcrumbSeparator = (typeof breadcrumbSeparators)[number];

export interface BreadcrumbOptions {
  separator?: BreadcrumbSeparator;
}

export interface SliderOptions {
  size?: ControlSize;
  tone?: ProgressTone;
}

export function sliderRatio(
  value: number | string | readonly string[] | null | undefined,
  min: number | string | null | undefined = 0,
  max: number | string | null | undefined = 100,
): number {
  const lo = Number(min ?? 0);
  const hi = Number(max ?? 100);
  const current = Number(Array.isArray(value) ? value[0] : (value ?? lo));
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo || !Number.isFinite(current)) {
    return 0;
  }
  return Math.max(0, Math.min(1, (current - lo) / (hi - lo)));
}

export function sliderPercent(
  value: number | string | readonly string[] | null | undefined,
  min: number | string | null | undefined = 0,
  max: number | string | null | undefined = 100,
): string {
  return `${sliderRatio(value, min, max) * 100}%`;
}

export const spinnerTones = ["current", "primary", "muted"] as const;
export type SpinnerTone = (typeof spinnerTones)[number];

export interface SpinnerOptions {
  size?: ControlSize;
  tone?: SpinnerTone;
  label?: string;
}
