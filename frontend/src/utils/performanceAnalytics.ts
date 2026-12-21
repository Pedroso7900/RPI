
import type {
  FinancialMetric,
  MetricFormat,
  PerformanceSnapshot,
} from "../Types/perfromance";

export function previousPeriod(
  period: string,
  months: number
): string {
  const date = new Date(`${period}-01T00:00:00Z`);

  date.setUTCMonth(date.getUTCMonth() - months);

  return date.toISOString().slice(0, 7);
}

export function getMetric(
  snapshots: PerformanceSnapshot[],
  market: string,
  period: string,
  metricId: string
): FinancialMetric | undefined {

  return snapshots
    .find(
      (item) =>
        item.market === market &&
        item.period === period
    )
    ?.metrics.find((metric) => metric.id === metricId);
}

export function getMetricDefinitions(
  snapshots: PerformanceSnapshot[]
): FinancialMetric[] {

  const definitions = new Map<string, FinancialMetric>();

  for (const snapshot of snapshots) {
    for (const metric of snapshot.metrics) {
      if (!definitions.has(metric.id)) {
        definitions.set(metric.id, metric);
      }
    }
  }

  return Array.from(definitions.values());
}

export function calculateDelta(
  actual: number | undefined,
  reference: number | undefined
): number | undefined {

  if (actual === undefined || reference === undefined) {
    return undefined;
  }

  return actual - reference;
}

export function formatMetric(
  value: number | undefined,
  format: MetricFormat,
  delta = false
): string {

  if (value === undefined || !Number.isFinite(value)) {
    return "—";
  }

  const options: Intl.NumberFormatOptions = {
    maximumFractionDigits: format === "integer" ? 0 : 2,
    signDisplay: delta ? "exceptZero" : "auto",
  };

  if (format === "percent" && delta) {
    return (
      new Intl.NumberFormat("en-US", options)
        .format(value * 100) + " pp"
    );
  }

  if (format === "percent") {
    options.style = "percent";
  }

  if (format === "currency") {
    options.style = "currency";
    options.currency = "EUR";
  }

  return new Intl.NumberFormat("en-US", options)
    .format(value);
}
