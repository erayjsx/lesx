export const buttonVariants = [
  "primary",
  "quiet",
  "danger",
  "danger-quiet",
  "outline",
] as const;
export const buttonSizes = ["sm", "md", "lg"] as const;

export interface ButtonAppearance {
  variant?: (typeof buttonVariants)[number];
  size?: (typeof buttonSizes)[number];
}

export const buttonDefaults = {
  variant: "primary",
  size: "md",
} as const satisfies Required<ButtonAppearance>;
export type { ChartData, ChartNode, ChartFilter, ChartFilterDetail, ChartSelectDetail, ChartSeries, ChartType } from "./chart.js";
export type { BadgeOptions, BadgeSize, BadgeTone, BadgeVariant, SidebarVariant, SkeletonAnimation, SkeletonOptions, SkeletonVariant, TableOptions } from "./layout.js";
export { skeletonStyle } from "./layout.js";

export type ButtonGroupOrientation = "horizontal" | "vertical";
export type TabsSize = (typeof buttonSizes)[number];
export * from "./form.js";
export * from "./overlay.js";
export * from "./primitives.js";
