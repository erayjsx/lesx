<script lang="ts">
  import { dialogCloseIcon, toastActionClass, toastCancelClass, toastCloseClass } from "@lesx/styles";
  import { Toast, ToastAction, ToastClose, ToastDescription, ToastRegion, ToastTitle } from "@ui-sdk/svelte/toast";
  import type { ComponentProps } from "svelte";
  import type { ToastContent, ToastData } from "@ui-sdk/svelte/toast";

  let { closeLabel = "Dismiss notification", ...props }: Omit<ComponentProps<typeof ToastRegion>, "children"> & { closeLabel?: string } = $props();
</script>

<ToastRegion aria-label="Notifications" {...props} class="lesx-toast-stack">
  {#snippet children(item: ToastData<ToastContent>)}
    <Toast class="lesx-toast">
      <div class="lesx-toast-body">
        <ToastTitle />
        <ToastDescription />
        {#if item.action || item.cancel}
          <div class="lesx-toast-actions">
            {#if item.cancel}
              <ToastClose class={toastCancelClass} action={item.cancel.onCancel}>{item.cancel.label}</ToastClose>
            {/if}
            {#if item.action}
              <ToastAction class={toastActionClass} />
            {/if}
          </div>
        {/if}
      </div>
      <ToastClose class={toastCloseClass} aria-label={closeLabel}>{@html dialogCloseIcon}</ToastClose>
    </Toast>
  {/snippet}
</ToastRegion>
