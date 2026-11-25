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
