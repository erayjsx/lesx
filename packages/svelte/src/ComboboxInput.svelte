<script lang="ts">
  import type { ComboboxInputAppearance } from "@lesx/core";
  import { ComboboxInput as Primitive } from "@ui-sdk/svelte/combobox";
  import type { ComponentProps } from "svelte";

  let {
    size,
    invalid,
    "data-size": dataSize,
    "data-invalid": dataInvalid,
    "aria-invalid": ariaInvalid,
    class: className,
    ...props
  }: Omit<ComponentProps<typeof Primitive>, "size"> &
    ComboboxInputAppearance & {
      "data-size"?: ComboboxInputAppearance["size"];
      "data-invalid"?: string;
      "aria-invalid"?: ComponentProps<typeof Primitive>["aria-invalid"];
    } = $props();

  const resolvedSize = $derived(size ?? dataSize);
</script>

<Primitive
  {...props}
  data-size={resolvedSize && resolvedSize !== "md" ? resolvedSize : undefined}
  data-invalid={invalid ? "" : dataInvalid}
  aria-invalid={invalid ? true : ariaInvalid}
  class={["lesx-combobox-input", className]}
/>
