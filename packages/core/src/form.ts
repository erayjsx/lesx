export const controlSizes = ["sm", "md", "lg"] as const;
export type ControlSize = (typeof controlSizes)[number];

export const inputVariants = ["outline", "filled", "underline"] as const;
export type InputVariant = (typeof inputVariants)[number];

export const textareaResizes = ["none", "vertical", "horizontal", "both"] as const;
export type TextareaResize = (typeof textareaResizes)[number];

export const fieldLabelStyles = ["default", "floating", "notched"] as const;
export type FieldLabelStyle = (typeof fieldLabelStyles)[number];

export const radioGroupVariants = ["default", "card"] as const;
export type RadioGroupVariant = (typeof radioGroupVariants)[number];

export interface InputAppearance {
  size?: ControlSize;
  variant?: InputVariant;
  invalid?: boolean;
}

export interface TextareaAppearance extends InputAppearance {
  resize?: TextareaResize;
}

export interface FieldAppearance {
  labelStyle?: FieldLabelStyle;
}

export interface CheckboxAppearance {
  size?: ControlSize;
  invalid?: boolean;
}

export interface SwitchAppearance {
  size?: ControlSize;
}

export interface RadioGroupAppearance {
  size?: ControlSize;
  variant?: RadioGroupVariant;
  invalid?: boolean;
}

export interface SelectTriggerAppearance {
  size?: ControlSize;
  invalid?: boolean;
}
