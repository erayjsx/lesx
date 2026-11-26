<script lang="ts">
  import type { CheckboxAppearance } from "@lesx/core";
  import { Checkbox as Primitive } from "@ui-sdk/svelte/checkbox";
  import type { ComponentProps } from "svelte";

  let {
    size,
    invalid,
    "data-size": dataSize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    checked = $bindable(),
    class: className,
    ...props
  }: ComponentProps<typeof Primitive> &
    CheckboxAppearance & {
      "data-size"?: CheckboxAppearance["size"];
      "data-invalid"?: string;
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Primitive
  {...props}
  bind:checked
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-checkbox", className]}
/>
