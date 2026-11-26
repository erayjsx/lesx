import type { AlertDialogContentAppearance } from "@lesx/core";
import { watchDialogOrigins } from "@lesx/styles";
import { AlertDialogContent as Primitive } from "@ui-sdk/vue/alert-dialog";
import { defineComponent, h, onMounted, type PropType } from "vue";

export * from "@ui-sdk/vue/alert-dialog";

export type LesxAlertDialogContentProps = InstanceType<
  typeof Primitive
>["$props"] &
  AlertDialogContentAppearance & {
    "data-size"?: AlertDialogContentAppearance["size"];
  };

export const AlertDialogContent = defineComponent({
  name: "LesxAlertDialogContent",
  inheritAttrs: false,
  props: {
    size: String as PropType<AlertDialogContentAppearance["size"]>,
  },
  setup(props, { attrs, slots }) {
    onMounted(watchDialogOrigins);
    return () => {
      const resolvedSize =
        props.size ??
        (attrs["data-size"] as AlertDialogContentAppearance["size"]);
      return h(
        Primitive as any,
        {
          ...attrs,
          "data-size":
            resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined,
          class: ["lesx-dialog", attrs.class],
        },
        slots,
      );
    };
  },
});
