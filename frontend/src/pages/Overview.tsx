import { useState } from "react";
import KpiCard from "../components/dashboard/KpiCard";
import Filters from "../components/dashboard/Filters";
import PerformanceChart from "../components/dashboard/performanceChart";
import PerformanceMatrix from "../components/dashboard/performanceMatrix";
import { mockSnapshots, markets, periods } from "../data/mockSnapshot";
import { ALL_VEHICLES } from "../Types/perfromance";
import "./Overview.css";
const totals = mockSnapshots.filter((s) => s.vehicle === ALL_VEHICLES);
export default function Overview() {
  const [market, setMarket] = useState(markets[0]);
  const [period, setPeriod] = useState(periods[0]);
  const history = totals.filter(
    (s) => s.market === market && s.period <= period,
  );
  const current = history.at(-1)!;
  return (
    <section className="overview-page">
      <div className="overview-heading">
        <h1>General Overview</h1>
        <p>Commercial and financial performance · Simulated data · EUR</p>
      </div>
      <Filters
        {...{ market, period }}
        onMarket={setMarket}
        onPeriod={setPeriod}
      />
      <div className="kpi-grid">
        {current.metrics.map((metric) => (
          <KpiCard key={metric.id} metric={metric} />
        ))}
      </div>
      <div className="charts-grid">
        <PerformanceChart
          title="Volume Performance"
          metricId="invoices"
          snapshots={history}
          endPeriod={period}
          format="integer"
          chartType="bar"
        />
        <PerformanceChart
          title="Profitability Evolution — Gross Margin"
          metricId="margin"
          snapshots={history}
          endPeriod={period}
          format="percent"
          chartType="line"
        />
      </div>
      <PerformanceMatrix
        snapshots={totals}
        period={period}
        selectedMarket={market}
      />
    </section>
  );
}
