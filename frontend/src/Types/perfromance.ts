export type MetricFormat = 
    | "integer"
    | "currency"
    | "decimal" | "percent";

export interface FinancialMetric {
    id: string;
    label: string;
    actual: number;
    budget?: number;
    format: MetricFormat;
}

export interface PerformanceSnapshot {
    vehicle: string;
    market: string;
    period: string;
    metrics: FinancialMetric[];
}

export const ALL_VEHICLES = "All vehicles";
