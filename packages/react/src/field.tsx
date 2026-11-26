"use client";

import type { FieldAppearance } from "@lesx/core";
import { Field as Primitive } from "@ui-sdk/react/field";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/field";

export type FieldProps = ComponentProps<typeof Primitive> &
  FieldAppearance & {
    "data-label"?: FieldAppearance["labelStyle"];
  };

export function Field({
  labelStyle,
  "data-label": dataLabel,
  className,
  ...props
}: FieldProps) {
  const resolvedLabel = labelStyle ?? dataLabel;
  return (
    <Primitive
      {...props}
      data-label={
        resolvedLabel && resolvedLabel !== "default" ? resolvedLabel : undefined
      }
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-field ${extra}` : "lesx-field";
            }
          : className
            ? `lesx-field ${className}`
            : "lesx-field"
      }
    />
  );
}
