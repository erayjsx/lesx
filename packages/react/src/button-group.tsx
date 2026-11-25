import type { ComponentProps } from "react";
import type { ButtonGroupOrientation } from "@lesx/core";

export type ButtonGroupProps = ComponentProps<"div"> & {
  label: string;
  orientation?: ButtonGroupOrientation;
};

export function ButtonGroup({
  label,
  orientation = "horizontal",
  className = "",
  ...props
}: ButtonGroupProps) {
  return (
    <div
      {...props}
      className={`lesx-button-group ${className}`}
      role="group"
      aria-label={label}
      data-orientation={orientation}
    />
  );
}
