<script lang="ts">
  import "@lesx/web/route-progress";
  import type { RouteProgressElement } from "@lesx/web/route-progress";

  let { pending, label = "Loading", class: className }: { pending: boolean; label?: string; class?: string } = $props();
  let element: HTMLElement;

  $effect(() => {
    const progress = element as RouteProgressElement;
    if (pending) progress.start();
    return () => progress.finish();
  });
</script>

<lesx-route-progress bind:this={element} class={["lesx-route-progress-overlay", className]} role="status" hidden>
  <span class="lesx-route-progress-spinner" aria-hidden="true"></span>
  <span class="lesx-route-progress-label">{label}</span>
</lesx-route-progress>
