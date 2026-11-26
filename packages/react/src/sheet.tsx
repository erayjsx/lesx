"use client";

import { Drawer, DrawerBackdrop, DrawerContent, DrawerHandle } from "@ui-sdk/react/drawer";
import type { ComponentProps } from "react";

export {
  DrawerClose as SheetClose,
  DrawerDescription as SheetDescription,
  DrawerTitle as SheetTitle,
  DrawerTrigger as SheetTrigger,
} from "@ui-sdk/react/drawer";

/** A bottom sheet. Pass `snapPoints` (like [0.35, 0.6, 0.8]) to let people drag it taller. */
export function Sheet(props: ComponentProps<typeof Drawer>) {
  return <Drawer side="bottom" modal driver="pointer" {...props} />;
}

/** The sheet panel with its backdrop. A header holds the title and description, a footer the actions. */
export function SheetContent({ resizable = false, handleLabel = "Resize sheet", backdrop, children, ...props }: ComponentProps<typeof DrawerContent> & { resizable?: boolean; handleLabel?: string; backdrop?: "normal" | "blur" }) {
  return (
    <>
      <DrawerBackdrop data-lesx-sheet="" data-backdrop={backdrop} />
      <DrawerContent {...props} data-lesx-sheet="">
        {(state) => (
          <>
            {resizable && <DrawerHandle aria-label={handleLabel} />}
            {typeof children === "function" ? children(state) : children}
          </>
        )}
      </DrawerContent>
    </>
  );
}
