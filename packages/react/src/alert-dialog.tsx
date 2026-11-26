"use client";

import type { AlertDialogContentAppearance } from "@lesx/core";
import { watchDialogOrigins } from "@lesx/styles";
import { AlertDialogContent as Primitive } from "@ui-sdk/react/alert-dialog";
import { useEffect, type ComponentProps } from "react";

export * from "@ui-sdk/react/alert-dialog";

export type LesxAlertDialogContentProps = ComponentProps<typeof Primitive> &
  AlertDialogContentAppearance & {
    "data-size"?: AlertDialogContentAppearance["size"];
  };

export function AlertDialogContent({
  size,
  "data-size": dataSize,
  className,
  ...props
}: LesxAlertDialogContentProps) {
  const resolvedSize = size ?? dataSize;
  useEffect(() => {
    watchDialogOrigins();
  }, []);
  return (
    <Primitive
      {...props}
      data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
      className={
        typeof className === "function"
          ? (state) => {
              const extra = className(state);
              return extra ? `lesx-dialog ${extra}` : "lesx-dialog";
            }
          : className
            ? `lesx-dialog ${className}`
            : "lesx-dialog"
      }
    />
  );
}
