import type { ChartData } from "@lesx/core";
import type { EChartsType } from "echarts/core";

export type { ChartData } from "@lesx/core";

export interface ChartElement extends HTMLElement {
  data: ChartData | undefined;
  refresh(): void;
}

if (
  typeof customElements !== "undefined" &&
  !customElements.get("lesx-chart")
) {
  class LesxChart extends HTMLElement implements ChartElement {
    private config: ChartData | undefined;
    private canvas: HTMLDivElement | undefined;
    private chart: EChartsType | undefined;
    private renderer: typeof import("./chart-renderer.js") | undefined;
    private resize: ResizeObserver | undefined;
    private theme: MutationObserver | undefined;

    get data() {
      return this.config;
    }

    set data(value) {
      this.config = value;
      this.refresh();
    }

    connectedCallback() {
      this.classList.add("lesx-chart");
      this.refresh();
    }

    disconnectedCallback() {
      this.resize?.disconnect();
      this.theme?.disconnect();
      this.chart?.dispose();
      this.chart = undefined;
      this.canvas?.remove();
      this.canvas = undefined;
    }

    refresh() {
      if (!this.isConnected || !this.config) {
        this.chart?.clear();
        return;
      }
      this.style.blockSize = `${this.config.height ?? 240}px`;
      if (this.chart && this.renderer) {
        this.chart.resize();
        this.chart.setOption(this.renderer.chartOptions(this, this.config), {
          notMerge: true,
        });
      } else {
        void this.mount();
      }
    }

    private async mount() {
      let renderer: typeof import("./chart-renderer.js");
      try {
        renderer = await import("./chart-renderer.js");
      } catch (error) {
        this.dispatchEvent(new CustomEvent("chart-error", { detail: error }));
        return;
      }
      if (!this.isConnected || this.chart || !this.config) return;

      this.renderer = renderer;
      this.canvas = document.createElement("div");
      this.canvas.className = "lesx-chart-canvas";
      this.canvas.setAttribute("aria-hidden", "true");
      this.append(this.canvas);
      this.chart = renderer.init(this.canvas);
      this.resize = new ResizeObserver(() => this.chart?.resize());
      this.resize.observe(this);
      this.theme = new MutationObserver(() => this.refresh());
      for (
        let ancestor: HTMLElement | null = this;
        ancestor;
        ancestor = ancestor.parentElement
      ) {
        this.theme.observe(ancestor, {
          attributes: true,
          attributeFilter: [
            "data-lesx-theme",
            "data-theme",
            "data-docs-palette",
          ],
        });
      }
      this.refresh();
    }
  }

  customElements.define("lesx-chart", LesxChart);
}
