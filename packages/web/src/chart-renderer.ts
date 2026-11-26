import type { ChartData, ChartNode, ChartSeries } from "@lesx/core";
import { BarChart, CandlestickChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, ScatterChart, TreemapChart } from "echarts/charts";
import { DataZoomComponent, DatasetComponent, GridComponent, LegendComponent, MarkLineComponent, RadarComponent, TooltipComponent, VisualMapComponent } from "echarts/components";
import { graphic, init as initChart, use, type EChartsCoreOption } from "echarts/core";
import { CanvasRenderer, SVGRenderer } from "echarts/renderers";

// Loaded on demand by <lesx-chart>, so ECharts stays out of the page until a chart is on screen.
use([
  BarChart, CandlestickChart, GaugeChart, HeatmapChart, LineChart, PieChart, RadarChart, ScatterChart, TreemapChart,
  DataZoomComponent, DatasetComponent, GridComponent, LegendComponent, MarkLineComponent, RadarComponent, TooltipComponent, VisualMapComponent,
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
  const numbers = data.numberFormat ? new Intl.NumberFormat(undefined, data.numberFormat) : undefined;
  const format = data.format ?? (numbers ? (v: number) => numbers.format(v) : undefined);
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
    const placement = data.legend === false ? false : data.legend === "top" ? "top" : "bottom";
    return merge({
      ...base,
      legend: placement ? { [placement]: 0, textStyle: text, icon: "roundRect", itemWidth: 10, itemHeight: 10 } : { show: false },
      series: [{
        type: "pie",
        radius: data.type === "donut" ? ["52%", "76%"] : [0, "76%"],
        startAngle: data.semicircle ? 180 : 90,
        endAngle: data.semicircle ? 0 : "auto",
        center: ["50%", data.semicircle ? (placement === "bottom" ? "66%" : "74%") : placement === "bottom" ? "44%" : placement === "top" ? "56%" : "50%"],
        label: { show: !!data.showValues, position: "inside", formatter: "{d}%" },
        minShowLabelAngle: 12,
        itemStyle: { borderColor: token("surface"), borderWidth: 2, borderRadius: data.type === "donut" ? 4 : 0 },
        data: (data.labels ?? []).map((name, i) => ({ name, value: first.values[i] ?? 0 })),
      }],
    });
  }

  if (data.type === "treemap") {
    const flat = (data.labels ?? []).map((name, i) => ({ name, value: Number(all[0]?.values[i] ?? 0) }));
    // Each top-level group takes a palette color; its children share it, lighter by depth.
    const nodes = ((data.tree ?? flat) as readonly ChartNode[]).map((node, i) => ({ ...node, itemStyle: { color: node.color ?? palette[i % palette.length] } }));
    return merge({
      ...base,
      tooltip: { ...base.tooltip, trigger: "item" },
      series: [{
        type: "treemap",
        data: nodes,
        top: 0, left: 0, right: 0, bottom: data.tree ? 30 : 0,
        roam: false,
        nodeClick: data.tree ? "zoomToNode" : false,
        breadcrumb: { show: Boolean(data.tree), bottom: 0, height: 22, itemStyle: { color: token("border") || "#eee", borderColor: "transparent", textStyle: text }, emphasis: { itemStyle: { color: token("control") } } },
        label: { show: true, color: "#fff", fontFamily: style.fontFamily, fontSize: 12, fontWeight: 600, formatter: (p: { name: string; value: number }) => `${p.name}\n${format ? format(p.value) : p.value.toLocaleString()}`, lineHeight: 16 },
        upperLabel: { show: Boolean(data.tree), height: 22, color: "#fff", fontFamily: style.fontFamily, fontSize: 11, fontWeight: 650 },
        itemStyle: { borderColor: token("surface"), borderWidth: 2, gapWidth: 2, borderRadius: 6 },
        levels: [
          { itemStyle: { borderWidth: 0, gapWidth: 3 } },
          { colorSaturation: [0.45, 0.75], itemStyle: { gapWidth: 2, borderColorSaturation: 0.6 } },
          { colorSaturation: [0.35, 0.6] },
        ],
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
  const slider = data.zoom === true || data.zoom === "slider";
  const grid = sparkline ? { top: 2, right: 2, bottom: 2, left: 2 } : { top: legendPlace === "top" ? 36 : 12, right: 12, bottom: (legendPlace === "bottom" ? 36 : 12) + (slider ? 40 : 0), left: 12, outerBoundsMode: "same" };
  // Range zoom on the category axis: a handle bar under the chart and/or wheel and drag inside it.
  const dataZoom = !data.zoom ? undefined : [
    ...(data.zoom === true || data.zoom === "inside" ? [{ type: "inside", filterMode: "filter" }] : []),
    ...(slider ? [{
      type: "slider", height: 22, bottom: legendPlace === "bottom" ? 30 : 6, borderColor: "transparent",
      backgroundColor: token("border") ? `color-mix(in srgb, ${token("border")} 40%, transparent)` : undefined,
      fillerColor: `color-mix(in srgb, ${palette[0]} 14%, transparent)`, handleSize: "110%",
      handleStyle: { color: token("surface"), borderColor: token("control") }, moveHandleSize: 0,
      dataBackground: { lineStyle: { color: token("control") }, areaStyle: { color: token("border") } },
      selectedDataBackground: { lineStyle: { color: palette[0] }, areaStyle: { color: palette[0], opacity: 0.2 } },
      textStyle: text, brushSelect: false,
    }] : []),
  ];
  // Reference lines (a target, a limit) ride on the first series.
  const markLine = data.reference?.length ? {
    silent: true, symbol: "none",
    label: { position: "insideEndTop", ...text, formatter: (p: { name?: string; value?: number }) => p.name || (format ? format(Number(p.value)) : String(p.value)) },
    data: data.reference.map((r) => ({ name: r.label ?? "", yAxis: r.value, lineStyle: { color: r.color ?? token("control"), type: "dashed", width: 1.5 } })),
  } : undefined;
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
    const candles = data.candles;
    const prices = all[0]?.values ?? [];
    const up = candles?.upColor ?? palette[1] ?? "#18a889";
    const down = candles?.downColor ?? palette[3] ?? "#d96c83";
    return merge({
      ...base,
      grid,
      dataZoom,
      xAxis: { ...categoryAxis, boundaryGap: true },
      yAxis: valueAxis,
      tooltip: { ...base.tooltip, axisPointer: { type: "cross" } },
      series: [
        {
          type: "candlestick", name: all[0]?.name, data: prices, markLine,
          itemStyle: { color: candles?.hollow ? "transparent" : up, color0: down, borderColor: up, borderColor0: down },
        },
        ...(candles?.closeLine ? [{
          type: "line", name: "Close", showSymbol: false, smooth: false,
          data: prices.map((point) => typeof point === "number" ? null : point?.[1] ?? null),
          lineStyle: { color: palette[0], width: 1.5, type: "dashed" }, itemStyle: { color: palette[0] },
        }] : []),
      ],
    });
  }

  return merge({
    ...base,
    grid,
    dataZoom: horizontal ? undefined : dataZoom,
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
          large: big, barMaxWidth: 36, markLine: i === 0 ? markLine : undefined,
          label: data.showValues ? { show: true, position: data.stacked ? "inside" : horizontal ? "right" : "top", ...text, fontSize: 11, formatter: format ? (p: { value: number }) => format(Number(p.value)) : undefined } : undefined,
          itemStyle: { color: c, borderRadius: horizontal ? [0, round, round, 0] : [round, round, 0, 0] },
        };
      }
      return {
        type: "line", name: s.name, data: s.values, stack: data.stacked ? "total" : undefined,
        connectNulls: data.connectNulls ?? false,
        step: data.step ?? false, smooth: data.step ? false : data.smooth ?? true, markLine: i === 0 ? markLine : undefined,
        showSymbol: kind === "line" && !sparkline && !big && s.values.length <= 24,
        symbolSize: 6,
        sampling: big ? "lttb" : undefined,
        lineStyle: { type: s.stroke ?? "solid", width: sparkline ? 2 : 2.5, cap: "round", color: c },
        itemStyle: { color: c },
        areaStyle: kind === "area"
          ? { color: new graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: c }, { offset: 1, color: "transparent" }]), opacity: 0.25 }
          : undefined,
      };
    }),
  });
}
