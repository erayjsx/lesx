<script lang="ts">
  import { sliderRatio, type SliderOptions } from "@lesx/core";
  import type { HTMLInputAttributes } from "svelte/elements";

  let {
    size,
    tone,
    min = 0,
    max = 100,
    value = $bindable(),
    style,
    class: className,
    onpointerdown,
    onpointerup,
    onpointercancel,
    ...props
  }: Omit<HTMLInputAttributes, "type" | "size"> & SliderOptions = $props();

  let dragging = $state(false);
  const ratio = $derived(sliderRatio(value ?? min, min, max));
  const mergedStyle = $derived(
    style ? `--lesx-slider-ratio: ${ratio}; ${style}` : `--lesx-slider-ratio: ${ratio}`,
  );
</script>

<div
  class={["lesx-slider", className]}
  data-size={size && size !== "md" ? size : undefined}
  data-tone={tone && tone !== "primary" ? tone : undefined}
  data-dragging={dragging ? "" : undefined}
  style={mergedStyle}
>
  <span class="lesx-slider-fill" aria-hidden="true"></span>
  <span class="lesx-slider-thumb" aria-hidden="true"></span>
  <input
    {...props}
    type="range"
    {min}
    {max}
    bind:value
    onpointerdown={(event) => {
      dragging = true;
      onpointerdown?.(event);
    }}
    onpointerup={(event) => {
      dragging = false;
      onpointerup?.(event);
    }}
    onpointercancel={(event) => {
      dragging = false;
      onpointercancel?.(event);
    }}
  />
</div>
