export type BadgeTone = "neutral" | "accent" | "danger" | "success" | "warning";
export type BadgeSize = "sm" | "md" | "lg";
export type BadgeVariant = "solid" | "outline";
export interface BadgeOptions {
  tone?: BadgeTone;
  size?: BadgeSize;
  variant?: BadgeVariant;
}
export type SidebarVariant = "normal" | "inside" | "outside";

export interface TableOptions {
  variant?: "plain" | "surface";
  density?: "comfortable" | "compact";
  striped?: boolean;
  stickyHeader?: boolean;
}
