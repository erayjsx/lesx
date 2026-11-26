<script lang="ts">
  import type { SpinnerOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    size,
    tone = "current",
    label = "Loading",
    class: className,
    ...props
  }: HTMLAttributes<HTMLSpanElement> & SpinnerOptions = $props();
</script>

<span
  {...props}
  role="status"
  aria-label={label}
  class={["lesx-spinner", className]}
  data-size={size && size !== "md" ? size : undefined}
  data-tone={tone !== "current" ? tone : undefined}
></span>
