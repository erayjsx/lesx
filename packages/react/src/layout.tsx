import { skeletonStyle, type BadgeOptions, type SidebarVariant, type SkeletonOptions } from "@lesx/core";
import type { ComponentProps, ReactNode } from "react";

export function Badge({
  tone = "neutral", size, variant,
  className = "",
  ...props
}: ComponentProps<"span"> & BadgeOptions) {
  return (
    <span {...props} className={`lesx-badge ${className}`} data-tone={tone} data-size={size} data-variant={variant} />
  );
}

export function Card({ className = "", variant, ...props }: ComponentProps<"article"> & { variant?: "default" | "cover" }) {
  return <article {...props} className={`lesx-card ${className}`} data-variant={variant} />;
}

export function Header({ className = "", ...props }: ComponentProps<"header">) {
  return <header {...props} className={`lesx-header ${className}`} />;
}

/** Header, scrollable content and footer, like the Nuxt kit's UiSidebar. */
export function Sidebar({
  variant = "normal",
  className = "",
  "aria-label": label = "Sidebar",
  header,
  footer,
  children,
  collapsed = false,
  ...props
}: Omit<ComponentProps<"aside">, "children"> & {
  variant?: SidebarVariant;
  /** Narrow, icon-only rail. Wrap link text in `lesx-sidebar-label`. */
  collapsed?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <aside
      {...props}
      className={`lesx-sidebar ${className}`}
      data-variant={variant}
      data-collapsed={collapsed || undefined}
      aria-label={label}
    >
      {header != null && <header className="lesx-sidebar-header">{header}</header>}
      <div className="lesx-sidebar-content">{children}</div>
      {footer != null && <footer className="lesx-sidebar-footer">{footer}</footer>}
    </aside>
  );
}

export function Nav({
  className = "",
  "aria-label": label = "Navigation",
  ...props
}: ComponentProps<"nav">) {
  return (
    <nav
      {...props}
      className={`lesx-navigation-menu ${className}`}
      aria-label={label}
    />
  );
}

export function Skeleton({ className = "", variant, animation, width, height, style, ...props }: ComponentProps<"span"> & SkeletonOptions) {
  return (
    <span
      {...props}
      className={`lesx-skeleton ${className}`}
      data-variant={variant}
      data-animation={animation}
      style={{ ...skeletonStyle({ width, height }), ...style }}
      aria-hidden="true"
    />
  );
}
