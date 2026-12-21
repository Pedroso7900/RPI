import {
  ALL_VEHICLES,
  type PerformanceSnapshot,
  type FinancialMetric,
} from "../Types/perfromance";
import { previousPeriod } from "../utils/performanceAnalytics";
import { catalog } from "./mockPerformance";

export const markets = ["All Markets", "Brazil", "Argentina"];
export const periods = Array.from({ length: 12 }, (_, i) =>
  previousPeriod("2026-11", i),
);

// Synthetic monthly flows in EUR. Aggregate the flows before computing ratios.
function flows(units: number, price: number, discount: number, margin: number) {
  const gross = units * price;
  const incentives = gross * discount;
  const cost = (gross - incentives) * (1 - margin);
  return { units, gross, incentives, cost };
}
type Flow = ReturnType<typeof flows>;
function indicators(rows: Flow[]) {
  const { units, gross, incentives, cost } = rows.reduce((a, b) => ({
    units: a.units + b.units,
    gross: a.gross + b.gross,
    incentives: a.incentives + b.incentives,
    cost: a.cost + b.cost,
  }));
  const net = gross - incentives;
  return [
    units,
    gross / units,
    incentives / units,
    incentives / gross,
    net / units,
    cost / units,
    (net - cost) / units,
    (net - cost) / net,
    (net - cost) / 1e6,
  ];
}
const definitions: [string, string, FinancialMetric["format"]][] = [
  ["invoices", "Invoices", "integer"],
  ["turnover-unit", "Gross Revenue / Unit", "currency"],
  ["incentives", "Sales Incentives / Unit", "currency"],
  ["discount", "Incentive Rate", "percent"],
  ["net", "Net Revenue / Unit", "currency"],
  ["cost", "Cost of Sales / Unit", "currency"],
  ["profit", "Gross Profit / Unit", "currency"],
  ["margin", "Gross Margin", "percent"],
  ["total", "Gross Profit (€M)", "decimal"],
];

export const mockSnapshots: PerformanceSnapshot[] = [];
// Keep a prior year for every selectable month, including the earliest.
for (let t = 0; t < 24; t++) {
  const period = previousPeriod(periods[0], 23 - t);
  const entries = markets.slice(1).flatMap((market, c) =>
    catalog.map((car, i) => {
      const phase = t * 0.93 + i * 1.51 + c * 2;
      const volume =
        car.volume *
        (c ? 0.38 : 0.62) *
        (0.86 + t * 0.008 + 0.07 * Math.cos(t * 0.52));
      const price = car.price * (1 + c * 0.06 + t * 0.002);
      const discount = 0.105 + 0.018 * (i % 3) + 0.01 * c;
      const margin = 0.16 - 0.012 * (i % 4) + 0.01 * Math.sin(t * 0.5);
      return {
        market,
        vehicle: car.name,
        budget: flows(Math.round(volume), price, discount, margin),
        actual: flows(
          Math.round(
            volume *
              (1 + 0.12 * Math.sin(t * 1.2 + c) + 0.16 * Math.cos(phase)),
          ),
          price * (1 + 0.04 * Math.sin(phase)),
          discount + 0.023 * Math.cos(phase) + 0.013 * Math.sin(t + c),
          margin + 0.034 * Math.sin(t * 1.45 + c) + 0.028 * Math.cos(phase),
        ),
      };
    }),
  );
  for (const market of markets) {
    for (const vehicle of [ALL_VEHICLES, ...catalog.map((car) => car.name)]) {
      const rows = entries.filter(
        (row) =>
          (market === markets[0] || row.market === market) &&
          (vehicle === ALL_VEHICLES || row.vehicle === vehicle),
      );
      const actual = indicators(rows.map((row) => row.actual));
      const budget = indicators(rows.map((row) => row.budget));
      mockSnapshots.push({
        market,
        period,
        vehicle,
        metrics: definitions.map(([id, label, format], i) => ({
          id,
          label,
          format,
          actual: actual[i],
          budget: budget[i],
        })),
      });
    }
  }
}
