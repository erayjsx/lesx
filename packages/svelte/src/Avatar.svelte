<script lang="ts">
  import type { AvatarOptions } from "@lesx/core";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    src,
    alt = "",
    fallback,
    size,
    shape,
    status,
    class: className,
    children,
    ...props
  }: Omit<HTMLAttributes<HTMLSpanElement>, "children"> &
    AvatarOptions & {
      children?: Snippet;
    } = $props();

  let failed = $state(false);
  $effect(() => {
    void src;
    failed = false;
  });

  const showImage = $derived(Boolean(src) && !failed);
  const label = $derived(fallback ?? (alt ? alt.slice(0, 2) : ""));
</script>

<span
  {...props}
  class={["lesx-avatar", className]}
  data-size={size && size !== "md" ? size : undefined}
  data-shape={shape && shape !== "circle" ? shape : undefined}
  data-status={status}
  role={showImage ? undefined : "img"}
  aria-label={showImage ? undefined : alt || label || undefined}
>
  {#if showImage}
    <img {src} {alt} onerror={() => (failed = true)} />
  {:else if children}
    {@render children()}
  {:else}
    {label}
  {/if}
</span>
