import type { FinancialMetric, MetricFormat } from "../../Types/perfromance";

import "./KpiCard.css";

interface KpiCardProps {
    metric: FinancialMetric;
}

function formatValue(
    value: number,
    format: MetricFormat,
    signed = false
): string {

  const options: Intl.NumberFormatOptions = {
    signDisplay: signed ? "exceptZero": "auto"
  };

  switch(format) {
    case "integer":
        options.maximumFractionDigits = 0;
        break;
    case "currency":
        options.style = "currency";
        options.currency = "EUR";
        options.maximumFractionDigits = 0;
        options.minimumFractionDigits = 0;
        break;
    case "percent":
        options.style = "percent";
        options.maximumFractionDigits = 1;
        break;
  }

return new Intl.NumberFormat(
    "pt-BR",
    options
    ).format(value);
}

export default function KpiCard({metric}: KpiCardProps) {

    const difference = 
        metric.budget !== undefined
            ? metric.actual - metric.budget
            : undefined;

    const formattedDifference = 
        difference === undefined
        ? null
        :metric.format === "percent"
            ? `${new Intl.NumberFormat("pt-BR", {
                signDisplay: "exceptZero",
                maximumFractionDigits: 1,
                }).format(difference * 100)} pp`
            :formatValue(difference, metric.format, true);

    let comparisonClass = "";
    
    if(metric.id && difference != undefined) {
        if(difference < 0) {
            comparisonClass = "metric-critical";
        } else {
            comparisonClass = "metric-positive";
        }
    }

    let statusClass = "";

    if (metric.id === "pma-actualized-%") {

        if (metric.actual < 0) {
            statusClass = "metric-insane"
        } else if (metric.actual > 0 && metric.actual <= 0.07){
            statusClass = "metric-critical";
        } else if(metric.actual > 0.07 && metric.actual <= 0.149){
            statusClass = "metric-warining";
        }else {
            statusClass = "metric-positive";
        }
    }

    return (
        <article className={`kpi-card ${statusClass}`}>

            <span className="kpi-label">
                {metric.label}
            </span>

            <strong className="kpi-value">
                {formatValue(metric.actual, metric.format)}
            </strong>

            <div className={`kpi-comparison ${comparisonClass}`}>

                {formattedDifference !== null ? (
                    <span>
                        {formattedDifference} vs Budget
                    </span>
                ) : (
                    <span>Actual</span>
                )}

            </div>

        </article>
    );
}



