<script lang="ts">
  import type { ComponentProps } from "svelte";
  import Button from "./Button.svelte";

  let { class: className, ...props }: ComponentProps<typeof Button> & { "aria-label": string } = $props();
</script>

<Button {...props} class={["lesx-icon-button", className]} />
