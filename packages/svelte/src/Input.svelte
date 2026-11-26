<script lang="ts">
  import type { InputAppearance } from "@lesx/core";
  import { Input as Primitive } from "@ui-sdk/svelte/input";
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
  }: Omit<ComponentProps<typeof Primitive>, "size"> &
    InputAppearance & {
      "data-size"?: InputAppearance["size"];
      "data-variant"?: InputAppearance["variant"];
      "data-invalid"?: string;
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  bind:value
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "outline" ? resolvedVariant : undefined}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-input", className]}
/>
