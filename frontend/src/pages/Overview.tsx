import { useState } from "react";

import KpiCard from "../components/dashboard/KpiCard";

import "./Overview.css";
import { mockSnapshots } from "../data/mockSnapshot";

import PerformanceChart from "../components/dashboard/performanceChart";

import PerformanceMatrix from "../components/dashboard/performanceMatrix";
import { ALL_VEHICLES } from "../Types/perfromance";

const markets = Array.from(
    new Set(mockSnapshots.map((item) => item.market))
);

const periods = Array.from(
    new Set(mockSnapshots.map((item) => item.period))
)

const overviewSnapshots = mockSnapshots.filter(
(item) => item.vehicle === ALL_VEHICLES
);

export default function Overview() {

    const [SelectedMarket, SetSelectedMarket] = 
    useState("All markets");

    const [SelectedPeriod, SetSelectedPeriod] =
    useState("2026-10");

    const SelectedPerformance = mockSnapshots.find(
        (item) =>
            item.market === SelectedMarket &&
            item.period === SelectedPeriod
    );

    const perrformanceHistory = mockSnapshots.filter(
        (item) =>
            item.market === SelectedMarket &&
            item.period <= SelectedPeriod
    )

    function resetFilters() {
        SetSelectedPeriod("2026-10");
        SetSelectedMarket("All Markets")
    }

    return (
        <section className="overview-page">

            <div className="overview-heading">
                <h1>General Overview</h1>

                <p>
                    Finalcial and commercial performance overview.
                </p>   

            </div>

            <div className="overview-filters">
                <div className="filter-group">
                
                    <label htmlFor="market-filter">
                        Market
                    </label>

                    <select
                        id="market-filter"
                        value={SelectedMarket}
                        onChange={(event) =>
                        SetSelectedMarket(event.target.value)
                    }
                >

                {markets.map((market) => (
                    <option key={market} value={market}>
                        {market}
                    </option>
                    ))}
                    </select>
                </div>        

                <div className="filter-group">
                    <label htmlFor="Period-filter">
                        Period
                    </label>
                    
                    <select 
                        id="period-filter"
                        value={SelectedPeriod}
                        onChange={(event) => 
                            SetSelectedPeriod(event.target.value)
                        }
                    >
                    
                    {periods.map((period) => (
                        <option key={period} value={period}>
                            {period}
                        </option>
                        ))}
                    </select>
                </div>

                <button 
                    type="button"
                    className="reset-filters"
                    onClick={resetFilters}
                >
                    Reset Filters
                </button>

            </div>

            {SelectedPerformance ? (
                
                <div className="kpi-grid">
                    {SelectedPerformance.metrics.map((metric) => (
                        <KpiCard
                        key={metric.id}
                        metric={metric}
                        />
                    ))}
                </div>

            ) : (

            <div className="empty-state">
                <h3>No data available</h3>

                <p>
                    No financial records for the selected filters.
                </p>
            </div>

            )}
            
            <div className="charts-grid">

            <PerformanceChart
                title="Volume Performance"
                metricId="invoices"
                snapshots={perrformanceHistory}
                endPeriod={SelectedPeriod}
                format="integer"
                chartType="bar"
            />

            <PerformanceChart
                title="Profitability Evolution — PMA %"
                metricId="pma-actualized"
                snapshots={perrformanceHistory}
                endPeriod={SelectedPeriod}
                format="percent"
                chartType="line"
            />

            <PerformanceMatrix
                snapshots={overviewSnapshots}
                period={SelectedPeriod}
                selectedMarket={SelectedMarket}
            />

            </div>

            <div className="overview-data-notice">
                Demonstration data
            </div>

        </section>
    );
}