import type { ButtonGroupOrientation } from "@lesx/core";
import { h, type FunctionalComponent, type HTMLAttributes } from "vue";

export type ButtonGroupProps = HTMLAttributes & {
  label: string;
  orientation?: ButtonGroupOrientation;
};

export const ButtonGroup: FunctionalComponent<ButtonGroupProps> = (
  { label, orientation = "horizontal", ...props },
  { slots },
) =>
  h(
    "div",
    {
      ...props,
      class: ["lesx-button-group", props.class],
      role: "group",
      "aria-label": label,
      "data-orientation": orientation,
    },
    slots.default?.(),
  );

ButtonGroup.inheritAttrs = false;
