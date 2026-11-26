import "@ui-sdk/web/toast";
import { dialogCloseIcon, toastActionClass, toastCancelClass, toastCloseClass } from "@lesx/styles";

export * from "@ui-sdk/web/toast";

// <lesx-toaster>: the styled toast stack. Place it once, then call toast() from anywhere.
// Empty action and cancel buttons are filled from toast({ action, cancel }) and hidden when unused.
if (typeof customElements !== "undefined" && !customElements.get("lesx-toaster")) {
  customElements.define(
    "lesx-toaster",
    class extends HTMLElement {
      connectedCallback() {
        if (this.firstElementChild) return;
        const label = this.getAttribute("close-label") ?? "Dismiss notification";
        this.style.display = "contents";
        this.innerHTML = `
          <ui-toast-region class="lesx-toast-stack" aria-label="${this.getAttribute("aria-label") ?? "Notifications"}">
            <template>
              <ui-toast class="lesx-toast">
                <div class="lesx-toast-body">
                  <ui-toast-title></ui-toast-title>
                  <ui-toast-description></ui-toast-description>
                  <div class="lesx-toast-actions">
                    <ui-toast-close><button type="button" class="${toastCancelClass}"></button></ui-toast-close>
                    <ui-toast-action><button type="button" class="${toastActionClass}"></button></ui-toast-action>
                  </div>
                </div>
                <ui-toast-close><button type="button" class="${toastCloseClass}" aria-label="${label}">${dialogCloseIcon}</button></ui-toast-close>
              </ui-toast>
            </template>
          </ui-toast-region>`;
      }
    },
  );
}
