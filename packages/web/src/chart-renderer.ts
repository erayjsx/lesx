import type { ChartData } from "@lesx/core";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from "echarts/components";
import { graphic, init, use, type EChartsCoreOption } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";

use([
  BarChart,
  LineChart,
  PieChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  CanvasRenderer,
]);

export { init };

export function chartOptions(
  host: HTMLElement,
  data: ChartData,
): EChartsCoreOption {
  const style = getComputedStyle(host);
  const color = (token: string) =>
    style.getPropertyValue(`--lesx-color-${token}`).trim();
  const palette = data.colors?.length
    ? data.colors
    : [
        color("primary") || "#7862dc",
        "#18a889",
        "#e49a3a",
        "#d96c83",
        "#5e9fe8",
      ];
  const label = { color: color("muted"), fontFamily: style.fontFamily };
  const options = {
    animation: !matchMedia("(prefers-reduced-motion: reduce)").matches,
    animationDuration: 360,
    color: [...palette],
    tooltip: {
      renderMode: "richText",
      trigger: data.type === "donut" ? "item" : "axis",
      backgroundColor: color("surface"),
      borderColor: color("border"),
      textStyle: { color: color("foreground") },
    },
  };

  if (data.type === "donut") {
    return {
      ...options,
      legend: { bottom: 0, textStyle: label },
      series: [
        {
          type: "pie",
          radius: ["52%", "76%"],
          center: ["50%", "43%"],
          label: { show: false },
          data: data.labels.map((name, index) => ({
            name,
            value: data.values[index] ?? 0,
          })),
        },
      ],
    };
  }

  const horizontal = data.type === "horizontal-bar";
  const line = data.type === "line" || data.type === "area";
  const categories = {
    type: "category",
    data: [...data.labels],
    axisLabel: label,
    boundaryGap: !line,
  };
  const values = {
    type: "value",
    axisLabel: label,
    splitLine: { lineStyle: { color: color("border"), type: "dashed" } },
  };

  return {
    ...options,
    grid: { top: 12, right: 12, bottom: 12, left: 12, outerBoundsMode: "same" },
    xAxis: horizontal ? values : categories,
    yAxis: horizontal ? { ...categories, inverse: true } : values,
    series: [
      {
        type: line ? "line" : "bar",
        data: [...data.values],
        smooth: line,
        showSymbol: data.type === "line",
        lineStyle: line ? { width: 2.5, cap: "round" } : undefined,
        itemStyle: line
          ? undefined
          : { borderRadius: horizontal ? [0, 5, 5, 0] : [5, 5, 0, 0] },
        areaStyle:
          data.type === "area"
            ? {
                color: new graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: palette[0] ?? "#7862dc" },
                  { offset: 1, color: "transparent" },
                ]),
                opacity: 0.25,
              }
            : undefined,
      },
    ],
  };
}
