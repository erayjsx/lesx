"use client";

import {
  progressPercent,
  sliderRatio,
  type AlertOptions,
  type AvatarOptions,
  type BreadcrumbOptions,
  type KbdOptions,
  type ProgressOptions,
  type SeparatorOptions,
  type SliderOptions,
  type SpinnerOptions,
} from "@lesx/core";
import { useEffect, useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";

export type AvatarProps = Omit<ComponentProps<"span">, "children"> &
  AvatarOptions & {
    children?: ReactNode;
  };

export function Avatar({
  src,
  alt = "",
  fallback,
  size,
  shape,
  status,
  className = "",
  children,
  ...props
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const showImage = Boolean(src) && !failed;
  const label = fallback ?? (alt ? alt.slice(0, 2) : "");

  return (
    <span
      {...props}
      className={`lesx-avatar ${className}`.trim()}
      data-size={size && size !== "md" ? size : undefined}
      data-shape={shape && shape !== "circle" ? shape : undefined}
      data-status={status}
      role={showImage ? undefined : "img"}
      aria-label={showImage ? undefined : alt || label || undefined}
    >
      {showImage ? (
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        children ?? label
      )}
    </span>
  );
}

export function AvatarGroup({
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`lesx-avatar-group ${className}`.trim()}
      role="group"
    />
  );
}

export type AlertProps = Omit<ComponentProps<"div">, "title"> &
  AlertOptions & {
    icon?: ReactNode;
    action?: ReactNode;
  };

export function Alert({
  tone = "neutral",
  variant = "subtle",
  title,
  icon,
  action,
  className = "",
  children,
  role,
  ...props
}: AlertProps) {
  const resolvedRole =
    role ?? (tone === "danger" || tone === "warning" ? "alert" : "status");
  return (
    <div
      {...props}
      role={resolvedRole}
      className={`lesx-alert ${className}`.trim()}
      data-tone={tone !== "neutral" ? tone : undefined}
      data-variant={variant !== "subtle" ? variant : undefined}
    >
      {icon != null && (
        <span className="lesx-alert-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <div className="lesx-alert-body">
        {title != null && <p className="lesx-alert-title">{title}</p>}
        {children != null && (
          <div className="lesx-alert-description">{children}</div>
        )}
      </div>
      {action != null && <div className="lesx-alert-action">{action}</div>}
    </div>
  );
}

export type ProgressProps = ComponentProps<"div"> & ProgressOptions;

export function Progress({
  value,
  max = 100,
  size,
  tone,
  className = "",
  ...props
}: ProgressProps) {
  const pct = progressPercent(value, max);
  const indeterminate = pct === undefined;
  return (
    <div
      {...props}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : Math.min(max, Math.max(0, value!))}
      className={`lesx-progress ${className}`.trim()}
      data-size={size && size !== "md" ? size : undefined}
      data-tone={tone && tone !== "primary" ? tone : undefined}
      data-indeterminate={indeterminate ? "" : undefined}
    >
      <div
        className="lesx-progress-bar"
        style={
          indeterminate
            ? undefined
            : ({ "--lesx-progress-value": `${pct}%` } as CSSProperties)
        }
      />
    </div>
  );
}

export type SeparatorProps = ComponentProps<"div"> & SeparatorOptions;

export function Separator({
  orientation = "horizontal",
  decorative = false,
  label,
  className = "",
  children,
  ...props
}: SeparatorProps) {
  const content = children ?? label;
  return (
    <div
      {...props}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={`lesx-separator ${className}`.trim()}
      data-orientation={orientation !== "horizontal" ? orientation : undefined}
      data-labeled={content != null ? "" : undefined}
    >
      {content}
    </div>
  );
}

export type KbdProps = ComponentProps<"kbd"> & KbdOptions;

export function Kbd({ size, className = "", ...props }: KbdProps) {
  return (
    <kbd
      {...props}
      className={`lesx-kbd ${className}`.trim()}
      data-size={size && size !== "md" ? size : undefined}
    />
  );
}

export type BreadcrumbProps = ComponentProps<"nav"> & BreadcrumbOptions;

export function Breadcrumb({
  separator = "chevron",
  "aria-label": ariaLabel = "Breadcrumb",
  className = "",
  children,
  ...props
}: BreadcrumbProps) {
  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={`lesx-breadcrumb ${className}`.trim()}
      data-separator={separator !== "chevron" ? separator : undefined}
    >
      <ol>{children}</ol>
    </nav>
  );
}

export type BreadcrumbItemProps = ComponentProps<"li"> & {
  current?: boolean;
};

export function BreadcrumbItem({
  current = false,
  className = "",
  ...props
}: BreadcrumbItemProps) {
  return (
    <li
      {...props}
      className={`lesx-breadcrumb-item ${className}`.trim()}
      aria-current={current ? "page" : undefined}
      data-current={current ? "" : undefined}
    />
  );
}

export type SliderProps = Omit<ComponentProps<"input">, "type" | "size"> &
  SliderOptions;

export function Slider({
  size,
  tone,
  min = 0,
  max = 100,
  value,
  defaultValue,
  style,
  onInput,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  className = "",
  ...props
}: SliderProps) {
  const [live, setLive] = useState(value ?? defaultValue ?? min);
  const [dragging, setDragging] = useState(false);
  const current = value ?? live;
  const ratio = sliderRatio(current, min, max);
  return (
    <div
      className={`lesx-slider ${className}`.trim()}
      data-size={size && size !== "md" ? size : undefined}
      data-tone={tone && tone !== "primary" ? tone : undefined}
      data-dragging={dragging ? "" : undefined}
      style={{ "--lesx-slider-ratio": String(ratio), ...style } as CSSProperties}
    >
      <span className="lesx-slider-fill" aria-hidden="true" />
      <span className="lesx-slider-thumb" aria-hidden="true" />
      <input
        {...props}
        type="range"
        min={min}
        max={max}
        value={value}
        defaultValue={defaultValue}
        onPointerDown={(event) => {
          setDragging(true);
          onPointerDown?.(event);
        }}
        onPointerUp={(event) => {
          setDragging(false);
          onPointerUp?.(event);
        }}
        onPointerCancel={(event) => {
          setDragging(false);
          onPointerCancel?.(event);
        }}
        onInput={(event) => {
          setLive(event.currentTarget.value);
          onInput?.(event);
        }}
      />
    </div>
  );
}

export type SpinnerProps = ComponentProps<"span"> & SpinnerOptions;

export function Spinner({
  size,
  tone = "current",
  label = "Loading",
  className = "",
  ...props
}: SpinnerProps) {
  return (
    <span
      {...props}
      role="status"
      aria-label={label}
      className={`lesx-spinner ${className}`.trim()}
      data-size={size && size !== "md" ? size : undefined}
      data-tone={tone !== "current" ? tone : undefined}
    />
  );
}
