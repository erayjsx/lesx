import { Drawer, DrawerBackdrop, DrawerContent, DrawerHandle } from "@ui-sdk/vue/drawer";
import { defineComponent, h, type PropType } from "vue";

export {
  DrawerClose as SheetClose,
  DrawerDescription as SheetDescription,
  DrawerTitle as SheetTitle,
  DrawerTrigger as SheetTrigger,
} from "@ui-sdk/vue/drawer";

/** A bottom sheet. Pass `snap-points` (like [0.35, 0.6, 0.8]) to let people drag it taller. */
export const Sheet = defineComponent({
  name: "LesxSheet",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => h(Drawer as never, { side: "bottom", modal: true, driver: "pointer", ...attrs }, slots);
  },
});

/** The sheet panel with its backdrop. A header holds the title and description, a footer the actions. */
export const SheetContent = defineComponent({
  name: "LesxSheetContent",
  inheritAttrs: false,
  props: { resizable: Boolean, handleLabel: { type: String, default: "Resize sheet" }, backdrop: String as PropType<"normal" | "blur"> },
  setup(props, { attrs, slots }) {
    return () => [
      h(DrawerBackdrop as never, { "data-lesx-sheet": "", "data-backdrop": props.backdrop }),
      h(DrawerContent as never, { ...attrs, "data-lesx-sheet": "" }, {
        ...slots,
        default: (scope: unknown) => [props.resizable ? h(DrawerHandle as never, { "aria-label": props.handleLabel }) : null, slots.default?.(scope)],
      }),
    ];
  },
});
