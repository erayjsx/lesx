<script lang="ts">
  import type { AlertDialogContentAppearance } from "@lesx/core";
  import { watchDialogOrigins } from "@lesx/styles";
  import { AlertDialogContent as Primitive } from "@ui-sdk/svelte/alert-dialog";
  import type { ComponentProps } from "svelte";

  $effect(() => {
    watchDialogOrigins();
  });

  let {
    size,
    "data-size": dataSize,
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    AlertDialogContentAppearance & {
      "data-size"?: AlertDialogContentAppearance["size"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Primitive
  {...props}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  class={["lesx-dialog", className]}
/>
