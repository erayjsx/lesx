import type { ChartData, TableOptions } from "@lesx/core";
import "@lesx/web/chart";
import "@lesx/web/route-progress";
import "@lesx/web/table";
import type { RouteProgressElement } from "@lesx/web/route-progress";
import {
  defineComponent,
  h,
  ref,
  watchEffect,
  type FunctionalComponent,
  type HTMLAttributes,
  type PropType,
} from "vue";

export const Chart: FunctionalComponent<
  HTMLAttributes & { data: ChartData; label?: string }
> = ({ data, label = "Chart", ...props }, { slots }) =>
  h(
    "lesx-chart",
    { ...props, data, role: "img", "aria-label": label },
    slots.default?.(),
  );

export type TableProps = HTMLAttributes & TableOptions;

export const Table: FunctionalComponent<TableProps> = (
  { variant, density, striped, stickyHeader },
  { attrs, slots },
) =>
  h("lesx-table", {
    ...(variant === undefined ? {} : { "data-variant": variant }),
    ...(density === undefined ? {} : { "data-density": density }),
    ...(striped === undefined ? {} : { "data-striped": striped ? "" : undefined }),
    ...(stickyHeader === undefined ? {} : { "data-sticky-header": stickyHeader ? "" : undefined }),
    ...attrs,
  }, slots.default?.());

Table.props = {
  variant: String as PropType<TableOptions["variant"]>,
  density: String as PropType<TableOptions["density"]>,
  striped: { type: Boolean, default: undefined },
  stickyHeader: { type: Boolean, default: undefined },
};

Chart.inheritAttrs = false;
Table.inheritAttrs = false;

export const RouteProgress = defineComponent({
  props: {
    pending: Boolean,
    label: { type: String, default: "Loading" },
  },
  setup(props) {
    const element = ref<RouteProgressElement>();
    watchEffect(
      (onCleanup) => {
        const progress = element.value;
        if (props.pending) progress?.start();
        onCleanup(() => progress?.finish());
      },
      { flush: "post" },
    );

    return () =>
      h(
        "lesx-route-progress",
        {
          ref: element,
          class: "lesx-route-progress-overlay",
          role: "status",
          hidden: true,
        },
        [
          h("span", {
            class: "lesx-route-progress-spinner",
            "aria-hidden": "true",
          }),
          h("span", { class: "lesx-route-progress-label" }, props.label),
        ],
      );
  },
});
