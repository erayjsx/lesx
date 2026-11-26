export {
  DrawerClose as SheetClose,
  DrawerDescription as SheetDescription,
  DrawerTitle as SheetTitle,
  DrawerTrigger as SheetTrigger,
} from "@ui-sdk/svelte/drawer";
/** A bottom sheet. Pass `snapPoints` (like [0.35, 0.6, 0.8]) to let people drag it taller. */
export { default as Sheet } from "./Sheet.svelte";
/** The sheet panel with its backdrop. A header holds the title and description, a footer the actions. */
export { default as SheetContent } from "./SheetContent.svelte";
