<script lang="ts">
  import type { KbdOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    size,
    class: className,
    children,
    ...props
  }: HTMLAttributes<HTMLElement> & KbdOptions = $props();
</script>

<kbd
  {...props}
  class={["lesx-kbd", className]}
  data-size={size && size !== "md" ? size : undefined}
>
  {@render children?.()}
</kbd>
