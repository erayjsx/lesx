import type { ButtonAppearance } from "@lesx/core";
import { buttonClass } from "@lesx/styles";
import { Button as Primitive } from "@ui-sdk/vue/button";
import { h, type FunctionalComponent } from "vue";

export type ButtonProps = InstanceType<typeof Primitive>["$props"] &
  ButtonAppearance;

export const Button: FunctionalComponent<ButtonProps> = (
  { variant, size, ...props },
  { slots },
) =>
  h(
    Primitive,
    { ...props, class: [buttonClass({ variant, size }), props.class] },
    slots,
  );

Button.inheritAttrs = false;
