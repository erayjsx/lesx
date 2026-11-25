<script lang="ts">
  import "@lesx/web/chart";
  import type { ChartData, ChartElement } from "@lesx/web/chart";
  import type { HTMLAttributes } from "svelte/elements";

  let { data, label = "Chart", children, ...props }: HTMLAttributes<HTMLElement> & { data: ChartData; label?: string } = $props();
  let element: HTMLElement;
  $effect(() => { (element as ChartElement).data = data; });
</script>

<lesx-chart {...props} bind:this={element} role="img" aria-label={label}>
  {@render children?.()}
</lesx-chart>
