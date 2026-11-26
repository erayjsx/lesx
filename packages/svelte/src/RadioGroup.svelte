<script lang="ts">
  import type { RadioGroupAppearance } from "@lesx/core";
  import { RadioGroup as Primitive } from "@ui-sdk/svelte/radio";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    invalid,
    "data-size": dataSize,
    "data-variant": dataVariant,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    value = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    RadioGroupAppearance & {
      "data-size"?: RadioGroupAppearance["size"];
      "data-variant"?: RadioGroupAppearance["variant"];
      "data-invalid"?: string;
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  bind:value
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "default" ? resolvedVariant : undefined}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-radio-group", className]}
/>
