<script lang="ts">
  import type { ButtonAppearance } from "@lesx/core";
  import { buttonClass } from "@lesx/styles";
  import { Button as Primitive } from "@ui-sdk/svelte/button";
  import type { ComponentProps } from "svelte";

  let { variant, size, class: className, ...props }: ComponentProps<typeof Primitive> & ButtonAppearance = $props();
</script>

<Primitive {...props} class={[buttonClass({ variant, size }), className]} />
