<script lang="ts">
  import type { FieldAppearance } from "@lesx/core";
  import { Field as Primitive } from "@ui-sdk/svelte/field";
  import type { ComponentProps } from "svelte";

  let {
    labelStyle,
    "data-label": dataLabel,
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    FieldAppearance & {
      "data-label"?: FieldAppearance["labelStyle"];
    } = $props();

  const resolvedLabel = $derived(labelStyle ?? dataLabel);
</script>

<Primitive
  {...props}
  data-label={resolvedLabel && resolvedLabel !== "default" ? resolvedLabel : undefined}
  class={["lesx-field", className]}
/>
