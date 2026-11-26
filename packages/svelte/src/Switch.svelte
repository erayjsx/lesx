<script lang="ts">
  import type { SwitchAppearance } from "@lesx/core";
  import { Switch as Primitive } from "@ui-sdk/svelte/switch";
  import type { ComponentProps } from "svelte";

  let {
    size,
    "data-size": dataSize,
    checked = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    SwitchAppearance & {
      "data-size"?: SwitchAppearance["size"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Primitive
  {...props}
  bind:checked
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  class={["lesx-switch-track", className]}
/>
