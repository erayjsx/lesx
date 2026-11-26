<script lang="ts">
  import type { TooltipContentAppearance } from "@lesx/core";
  import { TooltipContent as Primitive } from "@ui-sdk/svelte/tooltip";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    "data-size": dataSize,
    "data-variant": dataVariant,
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    TooltipContentAppearance & {
      "data-size"?: TooltipContentAppearance["size"];
      "data-variant"?: TooltipContentAppearance["variant"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "default" ? resolvedVariant : undefined}
  class={["lesx-tooltip", className]}
/>
