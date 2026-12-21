
import type { PerformanceSnapshot } from "../Types/perfromance";
import { mockMetrics } from "./mockPerformance";
import {  } from "../pages/Analytics";

export const mockSnapshots: PerformanceSnapshot[] = [
  {
    vehicle: "Boreal",
    market: "All Markets",
    period: "2026-10",
    metrics: mockMetrics,
  },
  {
    vehicle: "Boreal",
    market: "Brazil",
    period: "2026-10",
    metrics: [
      {
        id: "invoices",
        label: "Invoices",
        actual: 7102,
        budget: 6800,
        format: "integer",
      },
      {
        id: "turnover-unit",
        label: "Turnover / Unit",
        actual: 23807,
        format: "currency",
      },
      {
        id: "pma-actualized",
        label: "PMA Actualized",
        actual: 0.162,
        budget: 0.136,
        format: "percent",
      },
    ],
  },
  {
    vehicle: "Kardian",
    market: "All Markets",
    period: "2026-10",
    metrics: [
      {
        id: "invoices",
        label: "Invoices",
        actual: 9200,
        budget: 8500,
        format: "integer",
      },
      {
        id: "turnover-unit",
        label: "Turnover / Unit",
        actual: 18400,
        format: "currency",
      },
      {
        id: "pma-actualized",
        label: "PMA Actualized",
        actual: 0.087,
        budget: 0.12,
        format: "percent",
      },
    ],
  },
  {
    vehicle: "Boreal",
    market: "All Markets",
    period: "2026-09",
    metrics: [
      {
        id: "invoices",
        label: "Invoices",
        actual: 13200,
        budget: 12500,
        format: "integer",
      },
      {
        id: "turnover-unit",
        label: "Turnover / Unit",
        actual: 24100,
        format: "currency",
      },
      {
        id: "pma-actualized",
        label: "PMA Actualized",
        actual: 0.154,
        budget: 0.14,
        format: "percent",
      },
    ],
  },
    {
    vehicle: "Duster",
    market: "Argentina",
    period: "2026-11",
    metrics: [
      {
        id: "invoices",
        label: "Invoices",
        actual: 8500,
        budget: 9000,
        format: "integer",
      },
      {
        id: "turnover-unit",
        label: "Turnover / Unit",
        actual: 21400,
        format: "currency",
      },
      {
        id: "pma-actualized",
        label: "PMA Actualized",
        actual: 0.172,
        budget: 0.15,
        format: "percent",
      },
    ],
  },
];
