
import { useState } from "react";

import PerformanceChart from
  "../components/dashboard/performanceChart";

import { mockSnapshots } from "../data/mockSnapshot";

import { ALL_VEHICLES } from "../Types/perfromance";

import {
  previousPeriod,
  getMetric,
  getMetricDefinitions,
  calculateDelta,
  formatMetric,
} from "../utils/performanceAnalytics";

import "../styles/financial.css";

interface FilterProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function Filter({
  label,
  value,
  options,
  onChange,
}: FilterProps) {
  return (
    <label className="financial-filter">
      {label}

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Analytics() {

    const [vehicle, setVehicle] = useState(ALL_VEHICLES);
    const [market, setMarket] = useState("All Markets");
    const [period, setPeriod] = useState("2026-10");
    const [metricId, setMetricId] = useState("vme-unit");
    const [lag, setLag] = useState("1");

    const vehicles = Array.from(
    new Set(mockSnapshots.map((item) => item.vehicle))
    );

    const markets = Array.from(
    new Set(mockSnapshots.map((item) => item.market))
    );

    const periods = Array.from(
    new Set(mockSnapshots.map((item) => item.period))
    ).sort().reverse();

    const definitions = getMetricDefinitions(mockSnapshots);

    const referencePeriod = previousPeriod(
        period, Number(lag)
    );

    const scope = mockSnapshots.filter(
        (item) => item.vehicle === vehicle
    );

    const history = scope.filter(
        (item) =>
        item.market === market &&
        item.period <= period
    );

    const metric = definitions.find(
        (item) => item.id === metricId
    );

    const comparisonPeriods = [0, 1, 2, 3].map(
        (month) => previousPeriod(period, month)
    );

  // Automated deviation detection

  const movements = definitions.flatMap((definition) => {

    const current = getMetric(
      scope, market, period, definition.id
    );

    const previous = getMetric(
      scope, market, referencePeriod, definition.id
    );

    if (!current || !previous) return [];

    const delta = current.actual - previous.actual;

    // Avoid division by zero
    if (
      definition.format !== "percent" &&
      previous.actual === 0
    ) {
      return [];
    }

    const score =
      definition.format === "percent"
        ? Math.abs(delta) / 0.02
        : Math.abs(delta / previous.actual) / 0.10;

    return [{
      ...definition,
      delta,
      score,
    }];
  })
    .filter((item) => item.score >= 1)
    .sort((a, b) => b.score - a.score);

    const totalInvoices = getMetric(
        scope, "All Markets", period, "invoices"
    )?.actual;

    const availableMarkets = Array.from(
        new Set(scope.map((item) => item.market))
    );

    return (
        <section className="analytics-page">

        <div>
            <h1>Financial Investigation Center</h1>

            <p className="financial-caption">
            Investigate movements and compare financial results.
            </p>
        </div>

        <div className="financial-filters">

            <Filter label="Vehicle" value={vehicle}
            options={vehicles} onChange={setVehicle} />

            <Filter label="Market" value={market}
            options={markets} onChange={setMarket} />

            <Filter label="Period" value={period}
            options={periods} onChange={setPeriod} />

            <label className="financial-filter">
            Indicator

            <select
                value={metricId}
                onChange={(event) => setMetricId(event.target.value)}
            >
                {definitions.map((item) => (
                <option key={item.id} value={item.id}>
                    {item.label}
                </option>
                ))}
            </select>
            </label>

            <label className="financial-filter">
            Comparison

            <select
                value={lag}
                onChange={(event) => setLag(event.target.value)}
            >
                <option value="1">vs M-1</option>
                <option value="2">vs M-2</option>
                <option value="3">vs M-3</option>
            </select>
            </label>

        </div>

        <article className="financial-panel">

            <h3>Priority Movements</h3>

            <p className="financial-caption">
            {period} vs {referencePeriod} · {market}
            </p>

            {movements.length === 0 ? (
            <p className="financial-caption">
                No qualifying movements found,
                or comparison data is unavailable.
            </p>
            ) : (
            <div className="movement-list">
                {movements.map((item) => (
                <button
                    key={item.id}
                    className={
                    `movement-item ${
                        metricId === item.id ? "active" : ""
                    }`
                    }
                    onClick={() => setMetricId(item.id)}
                >
                    <span>{item.label}</span>

                    <strong>
                    {formatMetric(item.delta, item.format, true)}
                    </strong>

                    <span>
                    {item.score.toFixed(1)}x threshold
                    </span>
                </button>
                ))}
            </div>
            )}

        </article>

        {metric && (
            <PerformanceChart
            title={`${metric.label} — Historical Evolution`}
            metricId={metricId}
            snapshots={history}
            endPeriod={period}
            format={metric.format}
            chartType="bar"
            />
        )}

        {metric && (
            <article className="financial-panel">

            <h3>Market Investigation — {metric.label}</h3>

            <p className="financial-caption">
                Select a market to investigate its historical results.
            </p>

            <div className="financial-table-wrapper">

                <table className="financial-table">
                <thead>
                    <tr>
                    <th>Market</th>

                    {comparisonPeriods.map((month, index) => (
                        <th key={month}>
                        {index === 0 ? "Actual" : `M-${index}`}
                        <small>{month}</small>
                        </th>
                    ))}

                    <th>vs M-{lag}</th>
                    <th>Invoices</th>
                    <th>Volume Share</th>
                    </tr>
                </thead>

                <tbody>

                    {availableMarkets.map((country) => {

                    const current = getMetric(
                        scope, country, period, metricId
                    );

                    const reference = getMetric(
                        scope, country, referencePeriod, metricId
                    );

                    const invoices = getMetric(
                        scope, country, period, "invoices"
                    )?.actual;

                    const share =
                        invoices !== undefined &&
                        totalInvoices !== undefined &&
                        totalInvoices > 0
                        ? invoices / totalInvoices
                        : undefined;

                    return (
                        <tr
                        key={country}
                        className={
                            country === market
                            ? "selected-market"
                            : ""
                        }
                        >
                        <th scope="row">
                            <button
                            className="market-link"
                            onClick={() => setMarket(country)}
                            >
                            {country}
                            </button>
                        </th>

                        {comparisonPeriods.map((month) => (
                            <td key={month}>
                            {formatMetric(
                                getMetric(
                                scope, country, month, metricId
                                )?.actual,
                                metric.format
                            )}
                            </td>
                        ))}

                        <td>
                            {formatMetric(
                            calculateDelta(
                                current?.actual,
                                reference?.actual
                            ),
                            metric.format,
                            true
                            )}
                        </td>

                        <td>
                            {formatMetric(invoices, "integer")}
                        </td>

                        <td>
                            {formatMetric(share, "percent")}
                        </td>

                        </tr>
                    );
                    })}

                </tbody>
                </table>

            </div>

            <p className="financial-caption">
                Volume share uses reported consolidated invoices.
                Market coverage may be incomplete.
            </p>

            </article>
        )}

        <p className="financial-caption">
            DEMONSTRATION DATA · Investigation thresholds are illustrative.
        </p>

        </section>
    );
}
