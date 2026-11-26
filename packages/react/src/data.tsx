"use client";

import type { ChartData, ChartSelectDetail, TableOptions } from "@lesx/core";
import "@lesx/web/chart";
import "@lesx/web/route-progress";
import "@lesx/web/table";
import type { RouteProgressElement } from "@lesx/web/route-progress";
import { createElement, useEffect, useRef, type ComponentProps } from "react";

export function Chart({
  data,
  label = "Chart",
  onSelect,
  ...props
}: Omit<ComponentProps<"div">, "onSelect"> & {
  data: ChartData;
  label?: string;
  /** Called with the point that was clicked. */
  onSelect?: (detail: ChartSelectDetail) => void;
}) {
  const element = useRef<HTMLElement>(null);
  useEffect(() => {
    const chart = element.current;
    if (!chart || !onSelect) return;
    const listener = (event: Event) => onSelect((event as CustomEvent<ChartSelectDetail>).detail);
    chart.addEventListener("chart-select", listener);
    return () => chart.removeEventListener("chart-select", listener);
  }, [onSelect]);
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
