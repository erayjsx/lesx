import {
  progressPercent,
  sliderRatio,
  type AlertOptions,
  type AvatarShape,
  type AvatarSize,
  type AvatarStatus,
  type BreadcrumbOptions,
  type KbdOptions,
  type ProgressOptions,
  type SeparatorOptions,
  type SliderOptions,
  type SpinnerOptions,
} from "@lesx/core";
import {
  defineComponent,
  h,
  ref,
  watch,
  type FunctionalComponent,
  type HTMLAttributes,
  type PropType,
} from "vue";

export const Avatar = defineComponent({
  name: "LesxAvatar",
  inheritAttrs: false,
  props: {
    src: String,
    alt: { type: String, default: "" },
    fallback: String,
    size: String as PropType<AvatarSize>,
    shape: String as PropType<AvatarShape>,
    status: String as PropType<AvatarStatus>,
  },
  setup(props, { attrs, slots }) {
    const failed = ref(false);
    watch(
      () => props.src,
      () => {
        failed.value = false;
      },
    );

    return () => {
      const showImage = Boolean(props.src) && !failed.value;
      const label = props.fallback ?? (props.alt ? props.alt.slice(0, 2) : "");
      return h(
        "span",
        {
          ...attrs,
          class: ["lesx-avatar", attrs.class],
          "data-size": props.size && props.size !== "md" ? props.size : undefined,
          "data-shape":
            props.shape && props.shape !== "circle" ? props.shape : undefined,
          "data-status": props.status,
          role: showImage ? undefined : "img",
          "aria-label": showImage ? undefined : props.alt || label || undefined,
        },
        showImage
          ? h("img", {
              src: props.src,
              alt: props.alt,
              onError: () => {
                failed.value = true;
              },
            })
          : slots.default?.() ?? label,
      );
    };
  },
});

export const AvatarGroup: FunctionalComponent<HTMLAttributes> = (
  props,
  { slots },
) =>
  h(
    "div",
    { ...props, class: ["lesx-avatar-group", props.class], role: "group" },
    slots.default?.(),
  );

AvatarGroup.inheritAttrs = false;

export const Alert: FunctionalComponent<HTMLAttributes & AlertOptions> = (
  { tone = "neutral", variant = "subtle", title, role, ...props },
  { slots },
) => {
  const resolvedRole =
    role ?? (tone === "danger" || tone === "warning" ? "alert" : "status");
  return h(
    "div",
    {
      ...props,
      role: resolvedRole,
      class: ["lesx-alert", props.class],
      "data-tone": tone !== "neutral" ? tone : undefined,
      "data-variant": variant !== "subtle" ? variant : undefined,
    },
    [
      slots.icon
        ? h("span", { class: "lesx-alert-icon", "aria-hidden": "true" }, slots.icon())
        : null,
      h("div", { class: "lesx-alert-body" }, [
        title != null ? h("p", { class: "lesx-alert-title" }, title) : null,
        slots.default
          ? h("div", { class: "lesx-alert-description" }, slots.default())
          : null,
      ]),
      slots.action
        ? h("div", { class: "lesx-alert-action" }, slots.action())
        : null,
    ],
  );
};

Alert.inheritAttrs = false;

export const Progress: FunctionalComponent<HTMLAttributes & ProgressOptions> = ({
  value,
  max = 100,
  size,
  tone,
  ...props
}) => {
  const pct = progressPercent(value, max);
  const indeterminate = pct === undefined;
  return h(
    "div",
    {
      ...props,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": max,
      "aria-valuenow": indeterminate
        ? undefined
        : Math.min(max, Math.max(0, value!)),
      class: ["lesx-progress", props.class],
      "data-size": size && size !== "md" ? size : undefined,
      "data-tone": tone && tone !== "primary" ? tone : undefined,
      "data-indeterminate": indeterminate ? "" : undefined,
    },
    [
      h("div", {
        class: "lesx-progress-bar",
        style: indeterminate ? undefined : { "--lesx-progress-value": `${pct}%` },
      }),
    ],
  );
};

Progress.inheritAttrs = false;

export const Separator: FunctionalComponent<
  HTMLAttributes & SeparatorOptions
> = (
  { orientation = "horizontal", decorative = false, label, ...props },
  { slots },
) => {
  const content = slots.default?.() ?? label;
  const hasContent = content != null && (!Array.isArray(content) || content.length > 0);
  return h(
    "div",
    {
      ...props,
      role: decorative ? "none" : "separator",
      "aria-orientation": decorative ? undefined : orientation,
      class: ["lesx-separator", props.class],
      "data-orientation": orientation !== "horizontal" ? orientation : undefined,
      "data-labeled": hasContent ? "" : undefined,
    },
    hasContent ? content : undefined,
  );
};

Separator.inheritAttrs = false;

export const Kbd: FunctionalComponent<HTMLAttributes & KbdOptions> = (
  { size, ...props },
  { slots },
) =>
  h(
    "kbd",
    {
      ...props,
      class: ["lesx-kbd", props.class],
      "data-size": size && size !== "md" ? size : undefined,
    },
    slots.default?.(),
  );

Kbd.inheritAttrs = false;

export const Breadcrumb: FunctionalComponent<
  HTMLAttributes & BreadcrumbOptions
> = (
  { separator = "chevron", "aria-label": ariaLabel = "Breadcrumb", ...props },
  { slots },
) =>
  h(
    "nav",
    {
      ...props,
      "aria-label": ariaLabel,
      class: ["lesx-breadcrumb", props.class],
      "data-separator": separator !== "chevron" ? separator : undefined,
    },
    [h("ol", slots.default?.())],
  );

Breadcrumb.inheritAttrs = false;

export const BreadcrumbItem: FunctionalComponent<
  HTMLAttributes & { current?: boolean }
> = ({ current = false, ...props }, { slots }) =>
  h(
    "li",
    {
      ...props,
      class: ["lesx-breadcrumb-item", props.class],
      "aria-current": current ? "page" : undefined,
      "data-current": current ? "" : undefined,
    },
    slots.default?.(),
  );

BreadcrumbItem.inheritAttrs = false;

export const Slider = defineComponent({
  name: "LesxSlider",
  inheritAttrs: false,
  props: {
    size: String as PropType<SliderOptions["size"]>,
    tone: String as PropType<SliderOptions["tone"]>,
    min: { type: [Number, String], default: 0 },
    max: { type: [Number, String], default: 100 },
    value: [Number, String],
    modelValue: [Number, String],
  },
  emits: ["update:modelValue"],
  setup(props, { attrs, emit }) {
    const live = ref<number | string | undefined>(
      props.modelValue ?? props.value ?? props.min,
    );
    const dragging = ref(false);
    watch(
      () => props.modelValue ?? props.value,
      (next) => {
        if (next !== undefined) live.value = next;
      },
    );
    return () => {
      const current = props.modelValue ?? props.value ?? live.value;
      const ratio = sliderRatio(current, props.min, props.max);
      const { class: cls, style, ...inputAttrs } = attrs;
      return h(
        "div",
        {
          class: ["lesx-slider", cls],
          "data-size": props.size && props.size !== "md" ? props.size : undefined,
          "data-tone":
            props.tone && props.tone !== "primary" ? props.tone : undefined,
          "data-dragging": dragging.value ? "" : undefined,
          style: [{ "--lesx-slider-ratio": String(ratio) }, style],
        },
        [
          h("span", { class: "lesx-slider-fill", "aria-hidden": "true" }),
          h("span", { class: "lesx-slider-thumb", "aria-hidden": "true" }),
          h("input", {
            ...inputAttrs,
            type: "range",
            min: props.min,
            max: props.max,
            value: current,
            onPointerdown: (event: PointerEvent) => {
              dragging.value = true;
              if (typeof attrs.onPointerdown === "function") attrs.onPointerdown(event);
            },
            onPointerup: (event: PointerEvent) => {
              dragging.value = false;
              if (typeof attrs.onPointerup === "function") attrs.onPointerup(event);
            },
            onPointercancel: (event: PointerEvent) => {
              dragging.value = false;
              if (typeof attrs.onPointercancel === "function") attrs.onPointercancel(event);
            },
            onInput: (event: Event) => {
              const val = (event.target as HTMLInputElement).value;
              live.value = val;
              emit("update:modelValue", val);
              if (typeof attrs.onInput === "function") attrs.onInput(event);
            },
          }),
        ],
      );
    };
  },
});

export const Spinner: FunctionalComponent<HTMLAttributes & SpinnerOptions> = ({
  size,
  tone = "current",
  label = "Loading",
  ...props
}) =>
  h("span", {
    ...props,
    role: "status",
    "aria-label": label,
    class: ["lesx-spinner", props.class],
    "data-size": size && size !== "md" ? size : undefined,
    "data-tone": tone !== "current" ? tone : undefined,
  });

Spinner.inheritAttrs = false;
