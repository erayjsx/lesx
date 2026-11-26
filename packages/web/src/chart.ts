import "./tabs.js";
import type { ChartData, ChartFilterDetail, ChartSelectDetail } from "@lesx/core";
import type { EChartsType } from "echarts/core";

export type { ChartData, ChartFilter, ChartFilterDetail, ChartSelectDetail, ChartSeries, ChartType } from "@lesx/core";

export interface ChartElement extends HTMLElement {
  data: ChartData | undefined;
  refresh(): void;
}

type Renderer = typeof import("./chart-renderer.js");
type GeoRenderer = typeof import("./chart-geo.js");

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
  let geoLoading: Promise<GeoRenderer> | undefined;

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
    private filterKey = "";
    private selected: number | undefined;
    private geoRenderer: GeoRenderer | undefined;
    private geo: ReturnType<GeoRenderer["createGeoChart"]> | undefined;
    private loadingEngine = false;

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
      this.resize = undefined;
      this.chart?.dispose();
      this.chart = undefined;
      this.geo?.destroy();
      this.geo = undefined;
    }

    /** The plot area is sized, not the element, so a header can sit above it. */
    private size() {
      if (!this.config) return;
      this.canvas ??= Object.assign(document.createElement("div"), { className: "lesx-chart-canvas" });
      if (this.config.type !== "globe") this.canvas.setAttribute("aria-hidden", "true");
      else this.canvas.removeAttribute("aria-hidden");
      this.canvas.style.blockSize = `${this.config.height ?? (this.config.type === "sparkline" ? 48 : 240)}px`;
      if (this.canvas.parentNode !== this) this.append(this.canvas);
    }

    /** The data on screen: the chosen range filter keeps only the last points. */
    private view(): ChartData | undefined {
      const data = this.config;
      const filter = data?.filters?.[this.selected ?? data.filter ?? data.filters.length - 1];
      if (!data || !filter || (!filter.last && !filter.offset)) return data;
      const offset = Math.max(0, Math.trunc(filter.offset ?? 0));
      const slice = <T>(points: readonly T[]) => {
        const end = Math.max(0, points.length - offset);
        const start = filter.last ? Math.max(0, end - Math.max(0, Math.trunc(filter.last))) : 0;
        return points.slice(start, end);
      };
      return {
        ...data,
        labels: data.labels && slice(data.labels),
        values: data.values && slice(data.values),
        series: data.series?.map((s) => ({ ...s, values: slice(s.values) })),
      };
    }

    /** Title, headline figure, change badge and the range filters, above the plot. */
    private header() {
      const data = this.config;
      const show = data && (data.title || data.value || data.filters?.length);
      const interactive = data?.filters?.length || data?.type === "globe";
      this.setAttribute("role", interactive ? "group" : "img");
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
      if (this.head.firstChild) this.head.firstChild.replaceWith(heading);
      else this.head.append(heading);
      const key = JSON.stringify(data.filters?.map((filter) => filter.label));
      const existing = this.head.querySelector("ui-tabs");
      if (existing && key === this.filterKey) {
        if (existing.getAttribute("value") !== String(current)) existing.setAttribute("value", String(current));
        return;
      }
      existing?.remove();
      this.filterKey = key ?? "";
      if (data.filters?.length) {
        const tabs = document.createElement("ui-tabs");
        tabs.className = "lesx-tabs";
        tabs.setAttribute("size", "sm");
        tabs.setAttribute("value", String(current));
        const list = document.createElement("ui-tabs-list");
        list.className = "lesx-tabs-list";
        list.setAttribute("aria-label", "Range");
        list.append(document.createElement("ui-tabs-indicator"));
        data.filters.forEach((filter, index) => {
          const tab = document.createElement("ui-tabs-tab");
          tab.setAttribute("value", String(index));
          const button = text("button", "lesx-tabs-tab", filter.label) as HTMLButtonElement;
          button.type = "button";
          tab.append(button);
          list.append(tab);
        });
        tabs.append(list);
        tabs.addEventListener("valuechange", (event) => {
          const index = Number((event as CustomEvent).detail.value);
          const filter = this.config?.filters?.[index];
          if (!filter || index === (this.selected ?? this.config?.filter ?? this.config!.filters!.length - 1)) return;
          this.selected = index;
          const detail: ChartFilterDetail = { index, filter };
          this.dispatchEvent(new CustomEvent("chart-filter", { detail, bubbles: true }));
          this.refresh();
        });
        this.head.append(tabs);
      }

    }

    /** Re-apply the current data, e.g. after a theme change (colors come from CSS tokens). */
    repaint() {
      const view = this.view();
      if (!view) return;
      if (this.geo) this.geo.render(view);
      if (this.chart && this.renderer) {
        // Merge so a legend selection or zoom survives the new colors.
        this.chart.setOption(this.renderer.chartOptions(this, view), { lazyUpdate: true });
      }
    }

    refresh() {
      this.size();
      this.header();
      const view = this.view();
      if (!this.resize || !this.canvas) return;
      if (!view) {
        this.chart?.clear();
        this.geo?.destroy();
        this.geo = undefined;
        return;
      }
      const geographic = view.type === "choropleth" || view.type === "globe";
      if (geographic) {
        this.chart?.dispose();
        this.chart = undefined;
        this.shape = undefined;
        if (!this.geoRenderer) {
          void this.loadEngine(true);
          return;
        }
        if (!this.geo) {
          const plot = document.createElement("div");
          plot.style.height = "100%";
          this.canvas.append(plot);
          this.geo = this.geoRenderer.createGeoChart(this, plot);
        }
        const plot = this.canvas.firstElementChild as HTMLElement;
        const globe = view.type === "globe";
        plot.toggleAttribute("tabindex", globe);
        if (globe) {
          plot.tabIndex = 0;
          plot.setAttribute("role", "group");
          plot.setAttribute("aria-label", "Globe controls. Arrow keys rotate; plus and minus zoom.");
        } else {
          plot.removeAttribute("role");
          plot.removeAttribute("aria-label");
        }
        this.geo.render(view);
        return;
      }
      this.geo?.destroy();
      this.geo = undefined;
      if (!this.renderer) {
        void this.loadEngine(false);
        return;
      }
      const mode = view.renderer ?? "canvas";
      if (!this.chart || mode !== this.mode) {
        this.chart?.dispose();
        this.chart = this.renderer.init(this.canvas, mode);
        this.mode = mode;
        this.shape = undefined;
        this.listen();
      }
      // Same kind of chart: update in place so values animate instead of redrawing from scratch.
      const shape = `${view.type}|${view.series?.length ?? 1}|${view.stacked}|${view.zoom}`;
      this.chart.setOption(this.renderer.chartOptions(this, view), shape === this.shape ? { replaceMerge: ["series", "xAxis", "yAxis"], lazyUpdate: true } : { notMerge: true, lazyUpdate: true });
      this.shape = shape;
    }

    private async loadEngine(geographic: boolean) {
      if (this.loadingEngine) return;
      this.loadingEngine = true;
      try {
        if (geographic) this.geoRenderer = await (geoLoading ??= import("./chart-geo.js"));
        else this.renderer = await (loading ??= import("./chart-renderer.js"));
      } catch (error) {
        if (geographic) geoLoading = undefined;
        else loading = undefined;
        if (this.isConnected) this.dispatchEvent(new CustomEvent("chart-error", { detail: error }));
        return;
      } finally {
        this.loadingEngine = false;
      }
      if (this.isConnected) this.refresh();
    }

    mount() {
      if (!this.isConnected || this.resize) return;
      this.size();
      // Coalesce resize bursts (dragging a window edge) into one resize per frame.
      this.resize = new ResizeObserver(() => {
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => {
          this.chart?.resize();
          this.geo?.resize();
        });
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
