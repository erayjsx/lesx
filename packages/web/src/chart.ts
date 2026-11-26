import type { ChartData, ChartSelectDetail } from "@lesx/core";
import type { EChartsType } from "echarts/core";

export type { ChartData, ChartSelectDetail, ChartSeries, ChartType } from "@lesx/core";

export interface ChartElement extends HTMLElement {
  data: ChartData | undefined;
  refresh(): void;
}

type Renderer = typeof import("./chart-renderer.js");

if (typeof customElements !== "undefined" && !customElements.get("lesx-chart")) {
  // One observer each for all charts: theme changes on <html>/<body>, and charts coming into view.
  const charts = new Set<LesxChart>();
  let themeWatch: MutationObserver | undefined;
  let viewWatch: IntersectionObserver | undefined;
  const watchTheme = () => {
    if (themeWatch) return;
    themeWatch = new MutationObserver(() => charts.forEach((chart) => chart.repaint()));
    for (const node of [document.documentElement, document.body])
      themeWatch.observe(node, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-lesx-theme", "data-docs-palette"] });
  };
  const watchView = () =>
    (viewWatch ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          viewWatch!.unobserve(entry.target);
          void (entry.target as LesxChart).mount();
        }
      },
      { rootMargin: "200px" },
    ));
  let loading: Promise<Renderer> | undefined;

  class LesxChart extends HTMLElement implements ChartElement {
    static observedAttributes = ["config"];
    private config: ChartData | undefined;
    private canvas: HTMLDivElement | undefined;
    private chart: EChartsType | undefined;
    private renderer: Renderer | undefined;
    private mode: "canvas" | "svg" | undefined;
    private shape: string | undefined;
    private resize: ResizeObserver | undefined;
    private frame = 0;

    get data() {
      return this.config;
    }

    set data(value) {
      this.config = value;
      this.refresh();
    }

    /** In plain HTML, the data can be a JSON `config` attribute. */
    attributeChangedCallback(_name: string, _old: string | null, value: string | null) {
      if (value) this.data = JSON.parse(value) as ChartData;
    }

    connectedCallback() {
      this.classList.add("lesx-chart");
      if (!this.hasAttribute("role")) this.setAttribute("role", "img");
      charts.add(this);
      watchTheme();
      this.size();
      watchView().observe(this);
    }

    disconnectedCallback() {
      charts.delete(this);
      viewWatch?.unobserve(this);
      cancelAnimationFrame(this.frame);
      this.resize?.disconnect();
      this.chart?.dispose();
      this.chart = undefined;
      this.canvas?.remove();
      this.canvas = undefined;
    }

    private size() {
      if (this.config) this.style.blockSize = `${this.config.height ?? (this.config.type === "sparkline" ? 48 : 240)}px`;
    }

    /** Re-apply the current data, e.g. after a theme change (colors come from CSS tokens). */
    repaint() {
      if (this.chart && this.renderer && this.config) this.chart.setOption(this.renderer.chartOptions(this, this.config), { notMerge: true, lazyUpdate: true });
    }

    refresh() {
      this.size();
      if (!this.config) {
        this.chart?.clear();
        return;
      }
      if (!this.chart || !this.renderer) return; // mount() applies it once the chart is in view
      if ((this.config.renderer ?? "canvas") !== this.mode) {
        this.chart.dispose();
        this.chart = this.renderer.init(this.canvas!, (this.mode = this.config.renderer ?? "canvas"));
        this.listen();
      }
      // Same kind of chart: update in place so values animate instead of redrawing from scratch.
      const shape = `${this.config.type}|${this.config.series?.length ?? 1}|${this.config.stacked}`;
      this.chart.setOption(this.renderer.chartOptions(this, this.config), shape === this.shape ? { replaceMerge: ["series", "xAxis", "yAxis"], lazyUpdate: true } : { notMerge: true, lazyUpdate: true });
      this.shape = shape;
    }

    async mount() {
      if (this.chart) return;
      let renderer: Renderer;
      try {
        renderer = await (loading ??= import("./chart-renderer.js"));
      } catch (error) {
        loading = undefined;
        this.dispatchEvent(new CustomEvent("chart-error", { detail: error }));
        return;
      }
      if (!this.isConnected || this.chart) return;
      this.renderer = renderer;
      this.canvas = document.createElement("div");
      this.canvas.className = "lesx-chart-canvas";
      this.canvas.setAttribute("aria-hidden", "true");
      this.append(this.canvas);
      this.mode = this.config?.renderer ?? "canvas";
      this.chart = renderer.init(this.canvas, this.mode);
      this.listen();
      // Coalesce resize bursts (dragging a window edge) into one resize per frame.
      this.resize = new ResizeObserver(() => {
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => this.chart?.resize());
      });
      this.resize.observe(this);
      this.refresh();
    }

    private listen() {
      this.chart?.on("click", (event) => {
        const detail: ChartSelectDetail = { series: String(event.seriesName ?? ""), name: String(event.name ?? ""), value: event.value, index: event.dataIndex };
        this.dispatchEvent(new CustomEvent("chart-select", { detail, bubbles: true }));
      });
    }
  }

  customElements.define("lesx-chart", LesxChart);
}
