<script lang="ts">
  import type { PaginationAppearance } from "@lesx/core";
  import { Pagination as Primitive } from "@ui-sdk/svelte/pagination";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    "data-size": dataSize,
    "data-variant": dataVariant,
    page = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    PaginationAppearance & {
      "data-size"?: PaginationAppearance["size"];
      "data-variant"?: PaginationAppearance["variant"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  bind:page
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "default" ? resolvedVariant : undefined}
  class={["lesx-pagination-root", className]}
/>
