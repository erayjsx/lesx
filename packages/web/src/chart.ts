import type { ChartData, ChartFilterDetail, ChartSelectDetail } from "@lesx/core";
import type { EChartsType } from "echarts/core";

export type { ChartData, ChartFilter, ChartFilterDetail, ChartSelectDetail, ChartSeries, ChartType } from "@lesx/core";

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
  // Only theme attributes: watching class or style would repaint on every click elsewhere on the page.
  const watchTheme = () => {
    if (themeWatch) return;
    themeWatch = new MutationObserver(() => charts.forEach((chart) => chart.repaint()));
    for (const node of [document.documentElement, document.body])
      themeWatch.observe(node, { attributes: true, attributeFilter: ["data-theme", "data-lesx-theme", "data-docs-palette"] });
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
    private head: HTMLDivElement | undefined;
    private selected: number | undefined;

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
    }

    /** The plot area is sized, not the element, so a header can sit above it. */
    private size() {
      if (!this.config) return;
      this.canvas ??= Object.assign(document.createElement("div"), { className: "lesx-chart-canvas" });
      this.canvas.setAttribute("aria-hidden", "true");
      this.canvas.style.blockSize = `${this.config.height ?? (this.config.type === "sparkline" ? 48 : 240)}px`;
      if (this.canvas.parentNode !== this) this.append(this.canvas);
    }

    /** The data on screen: the chosen range filter keeps only the last points. */
    private view(): ChartData | undefined {
      const data = this.config;
      const filter = data?.filters?.[this.selected ?? data.filter ?? data.filters.length - 1];
      if (!data || !filter?.last) return data;
      const n = filter.last;
      return {
        ...data,
        labels: data.labels?.slice(-n),
        values: data.values?.slice(-n),
        series: data.series?.map((s) => ({ ...s, values: s.values.slice(-n) })),
      };
    }

    /** Title, headline figure, change badge and the range filters, above the plot. */
    private header() {
      const data = this.config;
      const show = data && (data.title || data.value || data.filters?.length);
      if (!show) {
        this.head?.remove();
        this.head = undefined;
        return;
      }
      this.head ??= Object.assign(document.createElement("div"), { className: "lesx-chart-head" });
      if (this.head.parentNode !== this) this.prepend(this.head);
      const current = this.selected ?? data.filter ?? (data.filters?.length ?? 1) - 1;
      const chosen = data.filters?.[current];
      const value = chosen?.value ?? data.value;
      const change = chosen?.change ?? data.change;
      const text = (tag: string, cls: string, content: string) => Object.assign(document.createElement(tag), { className: cls, textContent: content });
      const heading = document.createElement("div");
      heading.className = "lesx-chart-heading";
      if (data.title) heading.append(text("strong", "lesx-chart-title", data.title));
      if (data.description) heading.append(text("span", "lesx-chart-description", data.description));
      if (value || change !== undefined) {
        const figure = document.createElement("div");
        figure.className = "lesx-chart-figure";
        if (value) figure.append(text("span", "lesx-chart-value", value));
        if (change !== undefined) {
          const badge = text("span", "lesx-chart-change", `${change > 0 ? "+" : ""}${change}%`);
          badge.dataset.trend = change > 0 ? "up" : change < 0 ? "down" : "flat";
          figure.append(badge);
        }
        heading.append(figure);
      }
      const parts: Node[] = [heading];
      if (data.filters?.length) {
        const group = document.createElement("div");
        group.className = "lesx-chart-filters";
        group.setAttribute("role", "group");
        group.setAttribute("aria-label", "Range");
        data.filters.forEach((filter, index) => {
          const button = text("button", "lesx-chart-filter", filter.label) as HTMLButtonElement;
          button.type = "button";
          button.setAttribute("aria-pressed", String(index === current));
          button.addEventListener("click", () => {
            if (index === current) return;
            this.selected = index;
            const detail: ChartFilterDetail = { index, filter };
            this.dispatchEvent(new CustomEvent("chart-filter", { detail, bubbles: true }));
            this.refresh();
          });
          group.append(button);
        });
        parts.push(group);
      }
      this.head.replaceChildren(...parts);
    }

    /** Re-apply the current data, e.g. after a theme change (colors come from CSS tokens). */
    repaint() {
      const view = this.view();
      // Merge rather than replace, so a legend selection or zoom survives the new colors.
      if (this.chart && this.renderer && view) this.chart.setOption(this.renderer.chartOptions(this, view), { lazyUpdate: true });
    }

    refresh() {
      this.size();
      this.header();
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
      const shape = `${this.config.type}|${this.config.series?.length ?? 1}|${this.config.stacked}|${this.config.zoom}`;
      this.chart.setOption(this.renderer.chartOptions(this, this.view()!), shape === this.shape ? { replaceMerge: ["series", "xAxis", "yAxis"], lazyUpdate: true } : { notMerge: true, lazyUpdate: true });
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
      this.size();
      if (!this.canvas) return;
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
