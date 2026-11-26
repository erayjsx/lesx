"use client";

import type { InputAppearance } from "@lesx/core";
import {
  Input as Primitive,
  InputGroup as PrimitiveGroup,
} from "@ui-sdk/react/input";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/input";

function mergeClass<S>(
  base: string,
  className: string | ((state: S) => string | undefined) | undefined,
) {
  if (typeof className === "function") {
    return (state: S) => {
      const extra = className(state);
      return extra ? `${base} ${extra}` : base;
    };
  }
  return className ? `${base} ${className}` : base;
}

export type LesxInputProps = Omit<ComponentProps<typeof Primitive>, "size"> &
  InputAppearance & {
    "data-size"?: InputAppearance["size"];
    "data-variant"?: InputAppearance["variant"];
    "data-invalid"?: string;
  };

export function Input({
  size,
  variant,
  invalid,
  "data-size": dataSize,
  "data-variant": dataVariant,
  "data-invalid": dataInvalid,
  "aria-invalid": ariaInvalid,
  className,
  ...props
}: LesxInputProps) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "outline"
          ? resolvedVariant
          : undefined
      }
      data-invalid={invalid ? "" : dataInvalid}
      aria-invalid={invalid ? true : ariaInvalid}
      className={mergeClass("lesx-input", className)}
    />
  );
}

export type InputGroupProps = ComponentProps<typeof PrimitiveGroup> &
  Pick<InputAppearance, "size" | "variant"> & {
    "data-size"?: InputAppearance["size"];
    "data-variant"?: InputAppearance["variant"];
  };

export function InputGroup({
  size,
  variant,
  "data-size": dataSize,
  "data-variant": dataVariant,
  className,
  ...props
}: InputGroupProps) {
  const resolvedSize = size ?? dataSize;
  const resolvedVariant = variant ?? dataVariant;
  return (
    <PrimitiveGroup
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      data-variant={
        resolvedVariant && resolvedVariant !== "outline"
          ? resolvedVariant
          : undefined
      }
      className={mergeClass("lesx-input-group", className)}
    />
  );
}
