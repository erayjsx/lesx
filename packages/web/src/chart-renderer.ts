import type { ChartData, ChartSeries } from "@lesx/core";
import { BarChart, CandlestickChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, ScatterChart } from "echarts/charts";
import { DatasetComponent, GridComponent, LegendComponent, RadarComponent, TooltipComponent, VisualMapComponent } from "echarts/components";
import { graphic, init as initChart, use, type EChartsCoreOption } from "echarts/core";
import { CanvasRenderer, SVGRenderer } from "echarts/renderers";

// Loaded on demand by <lesx-chart>, so ECharts stays out of the page until a chart is on screen.
use([
  BarChart, CandlestickChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, ScatterChart,
  DatasetComponent, GridComponent, LegendComponent, RadarComponent, TooltipComponent, VisualMapComponent,
  CanvasRenderer, SVGRenderer,
]);

export function init(element: HTMLElement, renderer: "canvas" | "svg" = "canvas") {
  return initChart(element, undefined, { renderer });
}

/** Above this many points, lines are down-sampled and bars drawn in large mode. */
const LARGE = 2000;

function series(data: ChartData): ChartSeries[] {
  if (data.series?.length) return [...data.series];
  return [{ name: "", values: data.values ?? [] }];
}

function deepMerge(base: Record<string, unknown>, extra: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    const current = out[key];
    out[key] =
      value && typeof value === "object" && !Array.isArray(value) && current && typeof current === "object" && !Array.isArray(current)
        ? deepMerge(current as Record<string, unknown>, value as Record<string, unknown>)
        : value;
  }
  return out;
}

export function chartOptions(host: HTMLElement, data: ChartData): EChartsCoreOption {
  const style = getComputedStyle(host);
  const token = (name: string) => style.getPropertyValue(`--lesx-color-${name}`).trim();
  const all = series(data);
  const palette = [
    ...(data.colors ?? []),
    ...(data.colors?.length ? [] : [token("primary") || "#7862dc", "#18a889", "#e49a3a", "#d96c83", "#5e9fe8", "#8a7cf0"]),
  ];
  const text = { color: token("muted"), fontFamily: style.fontFamily };
  const format = data.format;
  const sparkline = data.type === "sparkline";
  const axes = data.axes ?? !sparkline;
  const multi = all.length > 1;
  const legendPlace = data.legend === undefined ? (multi ? "bottom" : false) : data.legend === true ? "bottom" : data.legend;
  const legend = legendPlace ? { [legendPlace]: 0, textStyle: text, icon: "roundRect", itemWidth: 10, itemHeight: 10 } : { show: false };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const base = {
    animation: (data.animation ?? true) && !reduced,
    animationDuration: 360,
    animationDurationUpdate: 280,
    color: palette,
    legend,
    tooltip: {
      renderMode: "richText",
      trigger: ["donut", "pie", "scatter", "heatmap", "gauge", "radar"].includes(data.type) ? "item" : "axis",
      backgroundColor: token("surface"),
      borderColor: token("border"),
      textStyle: { color: token("foreground"), fontFamily: style.fontFamily },
      valueFormatter: format ? (v: unknown) => (typeof v === "number" ? format(v) : String(v)) : undefined,
    },
  };
  const merge = (option: Record<string, unknown>) => (data.options ? deepMerge(option, data.options) : option) as EChartsCoreOption;
  const color = (s: ChartSeries, i: number): string => s.color ?? palette[i % palette.length] ?? "#7862dc";

  // --- Whole-chart types without category axes.
  if (data.type === "donut" || data.type === "pie") {
    const first = all[0]!;
    return merge({
      ...base,
      legend: data.legend === false ? { show: false } : { ...legend, show: true, bottom: 0 },
      series: [{
        type: "pie",
        radius: data.type === "donut" ? ["52%", "76%"] : [0, "76%"],
        center: ["50%", "44%"],
        label: { show: false },
        itemStyle: { borderColor: token("surface"), borderWidth: 2, borderRadius: data.type === "donut" ? 4 : 0 },
        data: (data.labels ?? []).map((name, i) => ({ name, value: first.values[i] ?? 0 })),
      }],
    });
  }

  if (data.type === "gauge") {
    const value = Number(all[0]?.values[0] ?? 0);
    return merge({
      ...base,
      series: [{
        type: "gauge",
        min: data.min ?? 0,
        max: data.max ?? 100,
        startAngle: 210,
        endAngle: -30,
        progress: { show: true, roundCap: true, width: 12, itemStyle: { color: palette[0] } },
        axisLine: { roundCap: true, lineStyle: { width: 12, color: [[1, token("border")]] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        pointer: { show: false },
        anchor: { show: false },
        title: { offsetCenter: [0, "32%"], ...text },
        detail: { offsetCenter: [0, "-4%"], fontSize: 28, fontWeight: 650, color: token("foreground"), fontFamily: style.fontFamily, formatter: format ?? ((v: number) => `${v}`) },
        data: [{ value, name: data.labels?.[0] ?? "" }],
      }],
    });
  }

  if (data.type === "radar") {
    const max = data.max ?? Math.max(...all.flatMap((s) => s.values.map(Number)), 0) * 1.1;
    return merge({
      ...base,
      radar: {
        indicator: (data.labels ?? []).map((name) => ({ name, max })),
        radius: "64%",
        center: ["50%", legendPlace === "bottom" ? "46%" : "50%"],
        axisName: text,
        splitLine: { lineStyle: { color: token("border") } },
        splitArea: { show: false },
        axisLine: { lineStyle: { color: token("border") } },
      },
      series: [{
        type: "radar",
        symbolSize: 4,
        data: all.map((s, i) => ({ name: s.name, value: s.values.map(Number), lineStyle: { width: 2, color: color(s, i) }, itemStyle: { color: color(s, i) }, areaStyle: { color: color(s, i), opacity: 0.15 } })),
      }],
    });
  }

  // --- Charts on a grid.
  const grid = sparkline ? { top: 2, right: 2, bottom: 2, left: 2 } : { top: legendPlace === "top" ? 36 : 12, right: 12, bottom: legendPlace === "bottom" ? 36 : 12, left: 12, outerBoundsMode: "same" };
  const splitLine = { show: axes, lineStyle: { color: token("border"), type: "dashed" } };
  const valueAxis = { type: "value", show: axes, min: data.min, max: data.max, scale: data.min === undefined && data.type === "candlestick", axisLabel: { ...text, formatter: format }, splitLine };

  if (data.type === "scatter") {
    return merge({
      ...base,
      grid,
      xAxis: { ...valueAxis, min: undefined, max: undefined, scale: true },
      yAxis: valueAxis,
      series: all.map((s, i) => ({ type: "scatter", name: s.name, data: s.values, symbolSize: 8, large: s.values.length > LARGE, itemStyle: { color: color(s, i), opacity: 0.85 } })),
    });
  }

  if (data.type === "heatmap") {
    const cells = all[0]?.values as readonly (readonly number[])[] | undefined ?? [];
    const numbers = cells.map((c) => Number(c[2]));
    return merge({
      ...base,
      tooltip: { ...base.tooltip, trigger: "item" },
      grid: { ...grid, bottom: 44 },
      xAxis: { type: "category", data: [...(data.labels ?? [])], axisLabel: text, axisLine: { show: false }, axisTick: { show: false }, splitArea: { show: false } },
      yAxis: { type: "category", data: [...(data.rows ?? [])], axisLabel: text, axisLine: { show: false }, axisTick: { show: false } },
      visualMap: {
        min: data.min ?? Math.min(...numbers, 0),
        max: data.max ?? Math.max(...numbers, 1),
        orient: "horizontal",
        left: "center",
        bottom: 0,
        itemWidth: 10,
        itemHeight: 120,
        textStyle: text,
        inRange: { color: [token("border") || "#eee", palette[0]] },
      },
      series: [{ type: "heatmap", data: cells, itemStyle: { borderColor: token("surface"), borderWidth: 2, borderRadius: 3 }, emphasis: { itemStyle: { borderColor: token("foreground") } } }],
    });
  }

  const horizontal = data.type === "horizontal-bar";
  const lineLike = (t: string) => t === "line" || t === "area" || t === "sparkline";
  const categoryAxis = {
    type: "category",
    show: axes,
    data: [...(data.labels ?? [])],
    axisLabel: text,
    axisLine: { lineStyle: { color: token("border") } },
    axisTick: { show: false },
    boundaryGap: !lineLike(data.type) || all.some((s) => s.type === "bar"),
  };

  if (data.type === "candlestick") {
    const up = palette[1] ?? "#18a889";
    const down = palette[3] ?? "#d96c83";
    return merge({
      ...base,
      grid,
      xAxis: { ...categoryAxis, boundaryGap: true },
      yAxis: valueAxis,
      series: [{ type: "candlestick", name: all[0]?.name, data: all[0]?.values, itemStyle: { color: up, color0: down, borderColor: up, borderColor0: down } }],
    });
  }

  return merge({
    ...base,
    grid,
    xAxis: horizontal ? valueAxis : categoryAxis,
    yAxis: horizontal ? { ...categoryAxis, inverse: true } : valueAxis,
    series: all.map((s, i) => {
      const kind = s.type ?? (data.type === "bar" || horizontal ? "bar" : lineLike(data.type) ? (data.type === "line" ? "line" : "area") : "bar");
      const c = color(s, i);
      const big = s.values.length > LARGE;
      if (kind === "bar") {
        const round = data.stacked && i < all.length - 1 ? 0 : 5;
        return {
          type: "bar", name: s.name, data: s.values, stack: data.stacked ? "total" : undefined,
          large: big, barMaxWidth: 36,
          itemStyle: { color: c, borderRadius: horizontal ? [0, round, round, 0] : [round, round, 0, 0] },
        };
      }
      return {
        type: "line", name: s.name, data: s.values, stack: data.stacked ? "total" : undefined,
        smooth: data.smooth ?? true,
        showSymbol: kind === "line" && !sparkline && !big && s.values.length <= 24,
        symbolSize: 6,
        sampling: big ? "lttb" : undefined,
        lineStyle: { width: sparkline ? 2 : 2.5, cap: "round", color: c },
        itemStyle: { color: c },
        areaStyle: kind === "area"
          ? { color: new graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: c }, { offset: 1, color: "transparent" }]), opacity: 0.25 }
          : undefined,
      };
    }),
  });
}
