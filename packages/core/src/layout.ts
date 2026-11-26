export type BadgeTone = "neutral" | "accent" | "danger" | "success" | "warning";
export type BadgeSize = "sm" | "md" | "lg";
export type BadgeVariant = "solid" | "outline";
export interface BadgeOptions {
  tone?: BadgeTone;
  size?: BadgeSize;
  variant?: BadgeVariant;
}
/** text: a line of text; circle: an avatar; rect: an image or card. */
export type SkeletonVariant = "text" | "circle" | "rect";
export type SkeletonAnimation = "pulse" | "shimmer" | "none";
export interface SkeletonOptions {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  /** Any CSS length; numbers are pixels. */
  width?: string | number;
  height?: string | number;
}
/** Inline style for a skeleton's size; numbers become pixels. */
export function skeletonStyle({ width, height }: SkeletonOptions): Record<string, string> {
  const px = (v: string | number) => (typeof v === "number" ? `${v}px` : v);
  return { ...(width === undefined ? {} : { width: px(width) }), ...(height === undefined ? {} : { height: px(height) }) };
}
export type SidebarVariant = "normal" | "inside" | "outside";

export interface TableOptions {
  variant?: "plain" | "surface";
  density?: "comfortable" | "compact";
  striped?: boolean;
  stickyHeader?: boolean;
}
