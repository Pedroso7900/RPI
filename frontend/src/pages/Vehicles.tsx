import { useState } from "react";
import { ArrowUpRight, ArrowLeft, CarFront } from "lucide-react";
import { catalog } from "../data/mockPerformance";
import { markets, periods, mockSnapshots } from "../data/mockSnapshot";
import Filters from "../components/dashboard/Filters";
import KpiCard from "../components/dashboard/KpiCard";
import PerformanceChart from "../components/dashboard/performanceChart";
import { formatMetric, getMetric } from "../utils/performanceAnalytics";
import "./Overview.css";

type Model = (typeof catalog)[number];
function Photo({ car }: { car: Model }) {
  const [failed, setFailed] = useState(false);
  const uri = encodeURIComponent(
    "https://br.co.rplug.renault.com/product/model/" + car.paint,
  );
  return failed ? (
    <CarFront size={96} />
  ) : (
    <img
      alt={"Renault " + car.name}
      referrerPolicy="no-referrer"
      src={
        "https://www.renault.com.br/agg/vn/unique/ONE_DACIA_PP_XLARGE_DENSITY2/r_brandSite_carPicker_1.png?uri=" +
        uri
      }
      onError={() => setFailed(true)}
    />
  );
}
export default function Vehicles() {
  const [market, setMarket] = useState(markets[0]);
  const [period, setPeriod] = useState(periods[0]);
  const [selected, select] = useState<Model>();
  const scope = mockSnapshots.filter(
    (s) => s.market === market && s.period <= period,
  );
  const history = scope.filter((s) => s.vehicle === selected?.name);
  const metrics = history.at(-1)?.metrics ?? [];
  function cards(ids: string[]) {
    return (
      <div className="vehicle-stats">
        {ids.map((id) => (
          <KpiCard key={id} metric={metrics.find((m) => m.id === id)!} />
        ))}
      </div>
    );
  }
  return (
    <section className="overview-page">
      <div className="overview-heading">
        <h1>Vehicle Performance</h1>
        <p>Renault model range · Simulated sales and margins · EUR</p>
      </div>
      <Filters
        {...{ market, period }}
        onMarket={setMarket}
        onPeriod={setPeriod}
      />
      {selected ? (
        <>
          <button
            className="market-link back"
            onClick={() => select(undefined)}
          >
            <ArrowLeft size={16} /> All vehicles
          </button>
          <div className="vehicle-focus">
            {cards(["invoices", "turnover-unit", "discount"])}
            <div className="showroom">
              <span>{selected.segment}</span>
              <h2>Renault {selected.name}</h2>
              <Photo car={selected} />
            </div>
            {cards(["margin", "profit", "total"])}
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
              title="Gross Margin"
              metricId="margin"
              snapshots={history}
              endPeriod={period}
              format="percent"
              chartType="line"
            />
          </div>
        </>
      ) : (
        <div className="vehicle-grid">
          {catalog.map((car) => {
            const rows = scope.filter((s) => s.vehicle === car.name);
            return (
              <button
                key={car.name}
                className="showroom"
                onClick={() => select(car)}
              >
                <ArrowUpRight className="open-model" />
                <span>{car.segment}</span>
                <h2>{car.name}</h2>
                <Photo car={car} />
                <footer>
                  {formatMetric(
                    getMetric(rows, market, period, "invoices")?.actual,
                    "integer",
                  )}{" "}
                  invoices ·{" "}
                  {formatMetric(
                    getMetric(rows, market, period, "margin")?.actual,
                    "percent",
                  )}{" "}
                  margin
                </footer>
              </button>
            );
          })}
        </div>
      )}
      <p className="financial-caption">
        Vehicle images provided by{" "}
        <a href="https://www.renault.com.br/">Renault Brasil</a>
      </p>
    </section>
  );
}
