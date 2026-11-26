<script lang="ts">
  import type { AccordionAppearance } from "@lesx/core";
  import { Accordion as Primitive } from "@ui-sdk/svelte/accordion";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    "data-size": dataSize,
    "data-variant": dataVariant,
    value = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    AccordionAppearance & {
      "data-size"?: AccordionAppearance["size"];
      "data-variant"?: AccordionAppearance["variant"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  bind:value
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "bordered" ? resolvedVariant : undefined}
  class={["lesx-accordion", className]}
/>
