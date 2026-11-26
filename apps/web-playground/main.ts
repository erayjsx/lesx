import "lesx-ui/web";
import "lesx-ui/styles";

import type { ChartElement } from "lesx-ui/web/chart";

const chart = document.querySelector<ChartElement>("lesx-chart");
if (chart)
  chart.data = {
    type: "bar",
    labels: ["Mon", "Tue"],
    values: [3, 5],
    height: 140,
  };
