<script lang="ts">
  import type { MenuItemAppearance } from "@lesx/core";
  import { MenuItem as Primitive } from "@ui-sdk/svelte/menu";
  import type { ComponentProps } from "svelte";

  let {
    tone,
    "data-tone": dataTone,
    ...props
  }: ComponentProps<typeof Primitive> &
    MenuItemAppearance & {
      "data-tone"?: MenuItemAppearance["tone"];
    } = $props();

  const resolvedTone = $derived(tone ?? dataTone);
</script>

<Primitive
  {...props}
  data-tone={resolvedTone && resolvedTone !== "default" ? resolvedTone : undefined}
/>
