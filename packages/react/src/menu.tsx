"use client";

import type { MenuItemAppearance } from "@lesx/core";
import { MenuItem as Primitive } from "@ui-sdk/react/menu";
import type { ComponentProps } from "react";

export * from "@ui-sdk/react/menu";

export type LesxMenuItemProps = ComponentProps<typeof Primitive> &
  MenuItemAppearance & {
    "data-tone"?: MenuItemAppearance["tone"];
  };

export function MenuItem({
  tone,
  "data-tone": dataTone,
  ...props
}: LesxMenuItemProps) {
  const resolvedTone = tone ?? dataTone;
  return (
    <Primitive
      {...props}
      data-tone={
        resolvedTone && resolvedTone !== "default" ? resolvedTone : undefined
      }
    />
  );
}
