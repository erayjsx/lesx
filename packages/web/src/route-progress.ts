export interface RouteProgressElement extends HTMLElement {
  start(): void;
  finish(): void;
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("lesx-route-progress")
) {
  class RouteProgress extends HTMLElement implements RouteProgressElement {
    private timer: ReturnType<typeof setTimeout> | undefined;

    connectedCallback() {
      // Draw the spinner and label unless the page supplied its own content.
      this.setAttribute("role", "status");
      if (!this.hasAttribute("data-ready")) this.hidden = true;
      this.setAttribute("data-ready", "");
      if (!this.childElementCount) {
        const spinner = document.createElement("span");
        spinner.className = "lesx-route-progress-spinner";
        spinner.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.className = "lesx-route-progress-label";
        label.textContent = this.getAttribute("label") ?? "Loading";
        this.append(spinner, label);
      }
    }

    start() {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => {
        this.hidden = false;
      }, 120);
    }

    finish() {
      clearTimeout(this.timer);
      this.hidden = true;
    }

    disconnectedCallback() {
      this.finish();
    }
  }

  customElements.define("lesx-route-progress", RouteProgress);
}
