"use client";

import type { TextareaAppearance } from "@lesx/core";
import { Textarea as Primitive } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/textarea";

export type LesxTextareaProps = ComponentProps<typeof Primitive> &
  TextareaAppearance & {
    "data-size"?: TextareaAppearance["size"];
    "data-variant"?: TextareaAppearance["variant"];
    "data-resize"?: TextareaAppearance["resize"];
    "data-invalid"?: string;
  };

export function Textarea({
  size,
  variant,
  resize,
  invalid,
  "data-size": dataSize,
  "data-variant": dataVariant,
  "data-resize": dataResize,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: LesxTextareaProps) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  const resolvedResize = resize ?? dataResize;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "outline"
          ? resolvedVariant
          : undefined
      }
      data-resize={resolvedResize}
      data-invalid={invalid ? "" : dataInvalid}
      aria-invalid={invalid ? true : ariaInvalid}
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-textarea ${extra}` : "lesx-textarea";
            }
          : className
            ? `lesx-textarea ${className}`
            : "lesx-textarea"
      }
    />
  );
}
