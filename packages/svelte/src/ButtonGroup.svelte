<script lang="ts">
  import type { ButtonGroupOrientation } from "@lesx/core";
  import type { HTMLAttributes } from "svelte/elements";

  let { label, orientation = "horizontal", class: className, children, ...props }: HTMLAttributes<HTMLDivElement> & {
    label: string;
    orientation?: ButtonGroupOrientation;
  } = $props();
</script>

<div {...props} class={["lesx-button-group", className]} role="group" aria-label={label} data-orientation={orientation}>
  {@render children?.()}
</div>
