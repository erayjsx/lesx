<script lang="ts">
  import { progressPercent, type ProgressOptions } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    value,
    max = 100,
    size,
    tone,
    class: className,
    ...props
  }: HTMLAttributes<HTMLDivElement> & ProgressOptions = $props();

  const pct = $derived(progressPercent(value, max));
  const indeterminate = $derived(pct === undefined);
</script>

<div
  {...props}
  role="progressbar"
  aria-valuemin={0}
  aria-valuemax={max}
  aria-valuenow={indeterminate ? undefined : Math.min(max, Math.max(0, value!))}
  class={["lesx-progress", className]}
  data-size={size && size !== "md" ? size : undefined}
  data-tone={tone && tone !== "primary" ? tone : undefined}
  data-indeterminate={indeterminate ? "" : undefined}
>
  <div
    class="lesx-progress-bar"
    style={indeterminate ? undefined : `--lesx-progress-value: ${pct}%`}
  ></div>
</div>
