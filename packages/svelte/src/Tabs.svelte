<script lang="ts">
  import type { TabsSize } from "@lesx/core";
  import { Tabs as Primitive } from "@ui-sdk/svelte/tabs";
  import type { ComponentProps } from "svelte";

  let {
    size,
    "data-size": dataSize,
    value = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> & { size?: TabsSize; "data-size"?: TabsSize } = $props();
</script>

<Primitive {...props} bind:value data-size={size ?? dataSize ?? "md"} class={["lesx-tabs", className]} />
