<script lang="ts">
  import { Drawer } from "@ui-sdk/svelte/drawer";
  import type { ComponentProps } from "svelte";

  let { open = $bindable(), ...props }: ComponentProps<typeof Drawer> = $props();
</script>

<Drawer side="bottom" modal driver="pointer" {...props} bind:open />
