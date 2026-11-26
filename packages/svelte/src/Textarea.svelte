<script lang="ts">
  import type { TextareaAppearance } from "@lesx/core";
  import { Textarea as Primitive } from "@ui-sdk/svelte/textarea";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    resize,
    invalid,
    "data-size": dataSize,
    "data-variant": dataVariant,
    "data-resize": dataResize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    value = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    TextareaAppearance & {
      "data-size"?: TextareaAppearance["size"];
      "data-variant"?: TextareaAppearance["variant"];
      "data-resize"?: TextareaAppearance["resize"];
      "data-invalid"?: string;
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
  const resolvedResize = $derived(resize ?? dataResize);
</script>

<Primitive
  {...props}
  bind:value
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "outline" ? resolvedVariant : undefined}
  data-resize={resolvedResize}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-textarea", className]}
/>
