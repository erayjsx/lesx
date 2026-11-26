<script lang="ts">
  import type { InputAppearance } from "@lesx/core";
  import { InputGroup as Primitive } from "@ui-sdk/svelte/input";
  import type { ComponentProps } from "svelte";

  let {
    size,
    variant,
    "data-size": dataSize,
    "data-variant": dataVariant,
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    Pick<InputAppearance, "size" | "variant"> & {
      "data-size"?: InputAppearance["size"];
      "data-variant"?: InputAppearance["variant"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
  const resolvedVariant = $derived(variant ?? dataVariant);
</script>

<Primitive
  {...props}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-variant={resolvedVariant && resolvedVariant !== "outline" ? resolvedVariant : undefined}
  class={["lesx-input-group", className]}
/>
