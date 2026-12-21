import { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import { loadClosings, since, type Closing } from "../services/ptax";
import "./Overview.css";
const pairs = { usd: "USD / BRL", eur: "EUR / BRL", brl: "BRL / USD" };
type Pair = keyof typeof pairs;
const names = Object.keys(pairs) as Pair[];
const change = (a: number, b: number) =>
  (a / b - 1).toLocaleString("en-US", {
    style: "percent",
    signDisplay: "exceptZero",
    minimumFractionDigits: 2,
  });
export default function EconomicRadar() {
  const [attempt, retry] = useState(0);
  const [months, choose] = useState(3);
  const [pair, select] = useState<Pair>("usd");
  return (
    <section className="overview-page">
      <div className="overview-heading">
        <h1>Economic Radar</h1>
        <p>Exchange rates · Banco Central do Brasil · PTAX closing rates</p>
      </div>
      <div className="financial-tabs">
        {[3, 5, 12].map((n) => (
          <button
            key={n}
            aria-pressed={months === n}
            className={months === n ? "active" : ""}
            onClick={() => choose(n)}
          >
            {n === 12 ? "1 year" : n + " months"}
          </button>
        ))}
        <button onClick={() => retry(attempt + 1)}>Refresh</button>
      </div>
      <Rates key={attempt} {...{ months, pair, select }} />
      <p className="financial-caption">
        Source ·{" "}
        <a href="https://dadosabertos.bcb.gov.br/dataset/taxas-de-cambio-todos-os-boletins-diarios">
          BCB PTAX
        </a>{" "}
        · Selling rates in BRL per USD or EUR. BRL / USD is the reciprocal of
        USD / BRL. Changes use the first available close in the selected window.
      </p>
    </section>
  );
}
function Rates({
  months,
  pair,
  select,
}: {
  months: number;
  pair: Pair;
  select: (p: Pair) => void;
}) {
  const [data, set] = useState<Closing[]>();
  useEffect(() => {
    const controller = new AbortController();
    loadClosings(controller.signal)
      .then(set)
      .catch(() => {
        if (!controller.signal.aborted) set([]);
      });
    return () => controller.abort();
  }, []);
  if (!data)
    return (
      <div className="empty-state" role="status">
        Loading PTAX closings…
      </div>
    );
  const last = data.at(-1);
  if (!last)
    return (
      <div className="empty-state" role="alert">
        PTAX unavailable. Select Refresh to try again.
      </div>
    );
  const rows = data.filter((r) => r.date >= since(last.date, months));
  if (rows.length < 2) return <p>Insufficient closings in this period.</p>;
  const first = rows[0];
  const values = rows.map((r) => r[pair]);
  return (
    <>
      <p className="financial-caption">
        Latest common close · {last.date} · Select a currency pair to explore
        its history.
      </p>
      <div className="kpi-grid">
        {names.map((k) => (
          <button
            key={k}
            aria-pressed={pair === k}
            onClick={() => select(k)}
            className="kpi-card"
            style={{
              alignItems: "flex-start",
              borderColor: pair === k ? "var(--color-primary)" : undefined,
            }}
          >
            <span className="kpi-label">{pairs[k]}</span>
            <strong className="kpi-value">{last[k].toFixed(4)}</strong>
            <span className="kpi-comparison">
              {change(last[k], first[k])} since {first.date}
            </span>
          </button>
        ))}
      </div>
      <article className="financial-panel">
        <h3>{pairs[pair]} · Daily close</h3>
        <p className="financial-caption">
          Low {Math.min(...values).toFixed(4)} · High{" "}
          {Math.max(...values).toFixed(4)} · {rows.length} trading days
        </p>
        <ReactECharts
          style={{ height: 340 }}
          option={{
            grid: { left: 58, right: 16, bottom: 36, top: 18 },
            tooltip: {
              trigger: "axis",
              confine: true,
              valueFormatter: (v: number) => v.toFixed(4),
            },
            xAxis: {
              type: "category",
              data: rows.map((r) => r.date),
              boundaryGap: false,
              axisLabel: { color: "#abb4bf", hideOverlap: true },
            },
            yAxis: {
              type: "value",
              scale: true,
              axisLabel: { color: "#abb4bf" },
              splitLine: { lineStyle: { color: "#30343a", type: "dashed" } },
            },
            series: [
              {
                name: pairs[pair],
                data: values,
                type: "line",
                showSymbol: false,
                color: "#ffcc33",
                areaStyle: { opacity: 0.08 },
              },
            ],
          }}
        />
      </article>
    </>
  );
}
