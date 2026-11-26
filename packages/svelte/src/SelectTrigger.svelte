<script lang="ts">
  import type { SelectTriggerAppearance } from "@lesx/core";
  import { SelectTrigger as Primitive } from "@ui-sdk/svelte/select";
  import type { ComponentProps } from "svelte";

  let {
    size,
    invalid,
    "data-size": dataSize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    SelectTriggerAppearance & {
      "data-size"?: SelectTriggerAppearance["size"];
      "data-invalid"?: string;
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Primitive
  {...props}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-select-trigger", className]}
/>
