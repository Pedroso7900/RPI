import { useState } from "react";
import type { PerformanceSnapshot } from "../../Types/perfromance";
import {
  formatMetric,
  previousPeriod,
  getMetric,
  calculateDelta,
} from "../../utils/performanceAnalytics";
import "../../styles/financial.css";
const modes = ["Actual", "vs Budget", "vs M-1", "vs Y-1"] as const;
export default function PerformanceMatrix({
  snapshots,
  period,
  selectedMarket,
}: {
  snapshots: PerformanceSnapshot[];
  period: string;
  selectedMarket: string;
}) {
  const [mode, setMode] = useState<(typeof modes)[number]>("Actual");
  const current = snapshots.filter((s) => s.period === period);
  const basePeriod = previousPeriod(period, mode === "vs Y-1" ? 12 : 1);
  return (
    <article className="financial-panel">
      <h3>Financial Performance Matrix</h3>
      <div className="financial-tabs">
        {modes.map((m) => (
          <button
            key={m}
            aria-pressed={m === mode}
            className={m === mode ? "active" : ""}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="financial-caption">
        {period} ·{" "}
        {mode === "Actual"
          ? "Actual results"
          : "Change vs " +
            (mode === "vs Budget" ? "budget" : basePeriod) +
            " · Actual → reference shown below each change · pp = percentage points"}
      </p>
      <div className="financial-table-wrapper">
        <table className="financial-table">
          <thead>
            <tr>
              <th>Indicator</th>
              {current.map((s) => (
                <th
                  key={s.market}
                  className={
                    s.market === selectedMarket ? "selected-market" : ""
                  }
                >
                  {s.market}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {current[0]?.metrics.map(({ id, label, format }) => (
              <tr key={id}>
                <th scope="row">{label}</th>
                {current.map(({ market, metrics }) => {
                  const metric = metrics.find((m) => m.id === id);
                  const reference =
                    mode === "vs Budget"
                      ? metric?.budget
                      : getMetric(snapshots, market, basePeriod, id)?.actual;
                  return (
                    <td
                      key={market}
                      className={
                        market === selectedMarket ? "selected-market" : ""
                      }
                    >
                      {mode === "Actual" ? (
                        formatMetric(metric?.actual, format)
                      ) : (
                        <>
                          {formatMetric(
                            calculateDelta(metric?.actual, reference),
                            format,
                            true,
                          )}
                          <small>
                            {formatMetric(metric?.actual, format)} →{" "}
                            {formatMetric(reference, format)}
                          </small>
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
