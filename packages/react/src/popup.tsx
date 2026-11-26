"use client";

import { dialogCloseIcon, popupCloseClass } from "@lesx/styles";
import { PopoverClose, PopoverContent } from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";

export { Popover as Popup } from "./popover.js";
export * from "./popover.js";

export type PopupContentProps = ComponentProps<typeof PopoverContent> & {
  /** Where it opens: beside its trigger (default), above a sidebar footer, or pinned to a corner. */
  position?: "sidebar-footer" | "content-left" | "content-right";
  /** Show the X button in the corner. */
  closeButton?: boolean;
  closeLabel?: string;
};

/** The popup panel: lay out an optional img, a header with the title and description, and a footer. */
export function PopupContent({ position, closeButton = true, closeLabel = "Close", className, children, ...props }: PopupContentProps) {
  const close = closeButton && (
    <PopoverClose className={popupCloseClass} aria-label={closeLabel} dangerouslySetInnerHTML={{ __html: dialogCloseIcon }} />
  );
  return (
    <PopoverContent
      {...props}
      data-position={position}
      inline={props.inline ?? (position ? true : undefined)}
      className={typeof className === "function" ? (state) => `lesx-popup-content ${className(state) ?? ""}` : `lesx-popup-content ${className ?? ""}`}
    >
      {typeof children === "function" ? (state) => <>{close}{children(state)}</> : <>{close}{children}</>}
    </PopoverContent>
  );
}
