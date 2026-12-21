
import ReactECharts from "echarts-for-react";

import type { EChartsOption } from "echarts";

import type {
  PerformanceSnapshot,
  MetricFormat,
} from "../../Types/perfromance"

import "./performanceChart.css";

interface PerformanceChartProps {
  title: string;
  metricId: string;
  snapshots: PerformanceSnapshot[];
  endPeriod: string;
  format: MetricFormat;
  chartType: "bar" | "line";
}

function getRecentPeriods(endPeriod: string): string[] {
  const end = new Date(`${endPeriod}-01T00:00:00Z`);

  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(end.getTime());

    date.setUTCMonth(
      end.getUTCMonth() - (5 - index)
    );

    return date.toISOString().slice(0, 7);
  });
}

export default function PerformanceChart({
  title,
  metricId,
  snapshots,
  endPeriod,
  format,
  chartType,
}: PerformanceChartProps) {

  const periods = getRecentPeriods(endPeriod);

  const records = periods.map((period) => {
    const snapshot = snapshots.find(
      (item) => item.period === period
    );

    const metric = snapshot?.metrics.find(
      (item) => item.id === metricId
    );

    return {
      period,
      actual: metric?.actual,
      budget: metric?.budget,
    };
  });

  const actualValues = records.map(
    (record) => record.actual ?? "-"
  );

  const budgetValues = records.map(
    (record) => record.budget ?? "-"
  );

  const hasData = records.some(
    (record) =>
      record.actual !== undefined ||
      record.budget !== undefined
  );

  const formatter = new Intl.NumberFormat("en-US", {
    style:
      format === "percent"
        ? "percent"
        : format === "currency"
          ? "currency"
          : "decimal",

    currency: "EUR",
    maximumFractionDigits: format === "integer" ? 0 : 2,
    minimumFractionDigits: 0,
  });

  const option: EChartsOption = {

    backgroundColor: "transparent",

    textStyle: {
      color: "#9ca3af",
      fontFamily: "Arial",
    },

    color: ["#ffcc33", "#777e89"],

    tooltip: {
      trigger: "axis",
      backgroundColor: "#1b1e23",
      borderColor: "#30343a",

      textStyle: {
        color: "#f4f4f5",
      },

      valueFormatter: (value) =>
        typeof value === "number"
          ? formatter.format(value)
          : "N/A",
    },

    legend: {
      data: ["Actual", "Budget"],
      top: 0,

      textStyle: {
        color: "#9ca3af",
      },
    },

    grid: {
      left: 16,
      right: 24,
      bottom: 16,
      top: 48,
      containLabel: true,
    },

    xAxis: {
      type: "category",
      data: periods,

      axisLabel: {
        color: "#9ca3af",
      },

      axisLine: {
        lineStyle: {
          color: "#30343a",
        },
      },
    },

    yAxis: {
      type: "value", scale: chartType === "line",

      axisLabel: {
        color: "#9ca3af",
        formatter: (value: number) =>
          formatter.format(value),
      },

      splitLine: {
        lineStyle: {
          color: "#30343a",
          type: "dashed",
        },
      },
    },

    series:
      chartType === "bar"
        ? [
            {
              name: "Actual",
              type: "bar",
              data: actualValues,
              barMaxWidth: 32,
            },
            {
              name: "Budget",
              type: "bar",
              data: budgetValues,
              barMaxWidth: 32,
            },
          ]
        : [
            {
              name: "Actual",
              type: "line",
              data: actualValues,
              connectNulls: false,
              symbolSize: 7,
              lineStyle: {
                width: 3,
              },
            },
            {
              name: "Budget",
              type: "line",
              data: budgetValues,
              connectNulls: false,
              symbolSize: 5,
              lineStyle: {
                type: "dashed",
              },
            },
          ],

    animationDuration: 350,
  };

  return (
    <article className="performance-chart">

      <h3 className="chart-title">{title}</h3>

      <p className="chart-description">
        Monthly evolution — Actual vs Budget
      </p>

      {hasData ? (
        <ReactECharts
          option={option}
          notMerge={true}
          style={{
            height: "320px",
            width: "100%",
          }}
        />
      ) : (
        <div className="chart-empty-state">
          No historical data available
        </div>
      )}

    </article>
  );
}
