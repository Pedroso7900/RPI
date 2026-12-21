
import { useState } from "react";

import type { PerformanceSnapshot } from "../../Types/perfromance"

import {
  previousPeriod,
  getMetric,
  getMetricDefinitions,
  calculateDelta,
  formatMetric,
} from "../../utils/performanceAnalytics";

import "../../styles/financial.css";

type MatrixMode = "actual" | "budget" | "previous" | "year";

interface PerformanceMatrixProps {
  snapshots: PerformanceSnapshot[];
  period: string;
  selectedMarket: string;
}

const standardMarkets = [
  "All Markets",
  "Brazil",
  "Argentina",
  "Mexico",
  "Uruguay",
  "Peru",
  "Chile",
  "Paraguay",
];

const marketLabels: Record<string, string> = {
  "All Markets": "Total",
  Brazil: "BRA",
  Argentina: "ARG",
  Mexico: "MEX",
  Uruguay: "URY",
  Peru: "PER",
  Chile: "CHL",
  Paraguay: "PRY",
};

export default function PerformanceMatrix({
  snapshots,
  period,
  selectedMarket,
}: PerformanceMatrixProps) {

  const [mode, setMode] = useState<MatrixMode>("actual");

  const markets = Array.from(
    new Set([
      ...standardMarkets,
      ...snapshots.map((item) => item.market),
    ])
  );

  const definitions = getMetricDefinitions(
    snapshots.filter((item) => item.period === period)
  );

  function getCellValue(market: string, metricId: string) {

    const current = getMetric(
      snapshots, market, period, metricId
    );

    if (!current) return undefined;

    switch (mode) {
      case "actual":
        return current.actual;

      case "budget":
        return calculateDelta(
          current.actual, current.budget
        );

      case "previous":
      case "year": {
        const reference = getMetric(
          snapshots,
          market,
          previousPeriod(period, mode === "year" ? 12 : 1),
          metricId
        );

        return calculateDelta(
          current.actual, reference?.actual
        );
      }
    }
  }

  return (
    <article className="financial-panel">

      <h3>Financial Performance Matrix</h3>

      <p className="financial-caption">{period}</p>

      <div className="financial-tabs">
        <button onClick={() => setMode("actual")}
          className={mode === "actual" ? "active" : ""}>
          Actual
        </button>

        <button onClick={() => setMode("budget")}
          className={mode === "budget" ? "active" : ""}>
          vs Budget
        </button>

        <button onClick={() => setMode("previous")}
          className={mode === "previous" ? "active" : ""}>
          vs M-1
        </button>

        <button onClick={() => setMode("year")}
          className={mode === "year" ? "active" : ""}>
          vs Y-1
        </button>
      </div>

      {definitions.length === 0 ? (
        <p className="financial-caption">
          No financial data available.
        </p>
      ) : (
        <div className="financial-table-wrapper">
          <table className="financial-table">

            <thead>
              <tr>
                <th>Indicator</th>

                {markets.map((market) => (
                  <th
                    key={market}
                    className={
                      selectedMarket === market
                        ? "selected-market"
                        : ""
                    }
                  >
                    {marketLabels[market] ?? market}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {definitions.map((metric) => (
                <tr key={metric.id}>
                  <th scope="row">{metric.label}</th>

                  {markets.map((market) => (
                    <td
                      key={market}
                      className={
                        selectedMarket === market
                          ? "selected-market"
                          : ""
                      }
                    >
                      {formatMetric(
                        getCellValue(market, metric.id),
                        metric.format,
                        mode !== "actual"
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

      <p className="financial-caption">
        Missing information is represented by —
      </p>

    </article>
  );
}
