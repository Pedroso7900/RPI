import { markets, periods } from "../../data/mockSnapshot";
export default function Filters({
  market,
  period,
  onMarket,
  onPeriod,
}: {
  market: string;
  period: string;
  onMarket: (value: string) => void;
  onPeriod: (value: string) => void;
}) {
  return (
    <div className="overview-filters">
      <label className="filter-group">
        Market
        <select
          id="market-filter"
          value={market}
          onChange={(e) => onMarket(e.target.value)}
        >
          {markets.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </label>
      <label className="filter-group">
        Period
        <select
          id="period-filter"
          value={period}
          onChange={(e) => onPeriod(e.target.value)}
        >
          {periods.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <button
        className="reset-filters"
        onClick={() => {
          onMarket(markets[0]);
          onPeriod(periods[0]);
        }}
      >
        Reset Filters
      </button>
    </div>
  );
}
