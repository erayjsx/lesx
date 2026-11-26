<script lang="ts">
  import type { AlertOptions } from "@lesx/core";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  let {
    tone = "neutral",
    variant = "subtle",
    title,
    icon,
    action,
    role,
    class: className,
    children,
    ...props
  }: Omit<HTMLAttributes<HTMLDivElement>, "title"> &
    AlertOptions & {
      icon?: Snippet;
      action?: Snippet;
    } = $props();

  const resolvedRole = $derived(
    role ?? (tone === "danger" || tone === "warning" ? "alert" : "status"),
  );
</script>

<div
  {...props}
  role={resolvedRole}
  class={["lesx-alert", className]}
  data-tone={tone !== "neutral" ? tone : undefined}
  data-variant={variant !== "subtle" ? variant : undefined}
>
  {#if icon}
    <span class="lesx-alert-icon" aria-hidden="true">{@render icon()}</span>
  {/if}
  <div class="lesx-alert-body">
    {#if title != null}
      <p class="lesx-alert-title">{title}</p>
    {/if}
    {#if children}
      <div class="lesx-alert-description">{@render children()}</div>
    {/if}
  </div>
  {#if action}
    <div class="lesx-alert-action">{@render action()}</div>
  {/if}
</div>
