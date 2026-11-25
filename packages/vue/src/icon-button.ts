import { h, type FunctionalComponent } from "vue";
import { Button, type ButtonProps } from "./button.js";

export type IconButtonProps = ButtonProps & { "aria-label": string };

export const IconButton: FunctionalComponent<IconButtonProps> = (
  props,
  { slots },
) => h(Button, { ...props, class: ["lesx-icon-button", props.class] }, slots);

IconButton.inheritAttrs = false;
