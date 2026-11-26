"use client";

import type { ChartData, ChartFilterDetail, ChartSelectDetail, TableOptions } from "@lesx/core";
import "@lesx/web/chart";
import "@lesx/web/route-progress";
import "@lesx/web/table";
import type { RouteProgressElement } from "@lesx/web/route-progress";
import { createElement, useEffect, useRef, type ComponentProps } from "react";

export function Chart({
  data,
  label = "Chart",
  onSelect,
  onFilterChange,
  ...props
}: Omit<ComponentProps<"div">, "onSelect"> & {
  data: ChartData;
  label?: string;
  /** Called with the point that was clicked. */
  onSelect?: (detail: ChartSelectDetail) => void;
  /** Called when a range filter in the toolbar is chosen. */
  onFilterChange?: (detail: ChartFilterDetail) => void;
}) {
  const element = useRef<HTMLElement>(null);
  useEffect(() => {
    const chart = element.current;
    if (!chart) return;
    const select = (event: Event) => onSelect?.((event as CustomEvent<ChartSelectDetail>).detail);
    const filter = (event: Event) => onFilterChange?.((event as CustomEvent<ChartFilterDetail>).detail);
    chart.addEventListener("chart-select", select);
    chart.addEventListener("chart-filter", filter);
    return () => {
      chart.removeEventListener("chart-select", select);
      chart.removeEventListener("chart-filter", filter);
    };
  }, [onSelect, onFilterChange]);
  return createElement("lesx-chart", {
    ...props,
    ref: element,
    data,
    role: "img",
    "aria-label": label,
  });
}

export type TableProps = ComponentProps<"div"> & TableOptions;

export function Table({ variant, density, striped, stickyHeader, ...props }: TableProps) {
  return createElement("lesx-table", {
    ...(variant === undefined ? {} : { "data-variant": variant }),
    ...(density === undefined ? {} : { "data-density": density }),
    ...(striped === undefined ? {} : { "data-striped": striped ? "" : undefined }),
    ...(stickyHeader === undefined ? {} : { "data-sticky-header": stickyHeader ? "" : undefined }),
    ...props,
  });
}

export function RouteProgress({
  pending,
  label = "Loading",
  className = "",
}: {
  pending: boolean;
  label?: string;
  className?: string;
}) {
  const element = useRef<RouteProgressElement>(null);
  useEffect(() => {
    const progress = element.current;
    if (pending) progress?.start();
    return () => progress?.finish();
  }, [pending]);

  return createElement(
    "lesx-route-progress",
    {
      ref: element,
      className: `lesx-route-progress-overlay ${className}`,
      role: "status",
      hidden: true,
    },
    <span className="lesx-route-progress-spinner" aria-hidden="true" />,
    <span className="lesx-route-progress-label">{label}</span>,
  );
}
