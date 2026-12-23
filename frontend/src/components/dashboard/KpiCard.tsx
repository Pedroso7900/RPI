import type { FinancialMetric } from "../../Types/perfromance";
import { formatMetric, calculateDelta } from "../../utils/performanceAnalytics";
import "./KpiCard.css";
export default function KpiCard({ metric }: { metric: FinancialMetric }) {
  const delta = calculateDelta(metric.actual, metric.budget);
  const lowerIsBetter = ["cost", "discount", "incentives"].includes(metric.id);
  const tone = !delta
    ? ""
    : (lowerIsBetter ? delta < 0 : delta > 0)
      ? "metric-positive"
      : "metric-critical";
  return (
    <article className="kpi-card">
      <span className="kpi-label">{metric.label}</span>
      <strong className="kpi-value">
        {formatMetric(metric.actual, metric.format)}
      </strong>
      <div className={"kpi-comparison " + tone}>
        {delta === undefined
          ? "Actual"
          : formatMetric(delta, metric.format, true) + " vs Budget"}
      </div>
    </article>
  );
}
