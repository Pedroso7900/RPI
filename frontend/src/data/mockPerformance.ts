import type { FinancialMetric } from "../Types/perfromance";

export const mockMetrics: FinancialMetric[] = [

    {
        id: "invoices",
        label: "Invoices",
        actual: 11652,
        budget: 32012,
        format: "integer",
    },
    {
        id: "turnover-unit",
        label: "Turnover Unit",
        actual: 22373,
        budget: 20370,
        format: "currency",
    },
    {
        id: "pma-actualized-unit",
        label: "PMA Actualized unit",
        actual: 811,
        budget: 3339.16,
        format: "currency",
    },
    {
        id: "pma-actualized-%",
        label: "PMA actualized %",
        actual: 0.036,
        budget: 0.164,
        format: "percent",
    },
    {
        id: "pma-actualized-meur",
        label: "PMA Actualized MEUR",
        actual: 9,
        budget: 106,
        format: "integer",
    },
    {
        id: "net-income-unit",
        label: "Net Income unit",
        actual: 17978,
        budget: 18145.10,
        format: "currency",
    },
    {
        id: "cogs-actualized-unit",
        label: "Cogs Actualized unit",
        actual: -17167,
        budget: -14805.95,
        format: "currency",        
    },
    {
        id: "vme-unit",
        label: "VME unit",
        actual: -4395,
        budget: -2225.31,
        format: "currency",
    },
    {
        id: "vme%",
        label: "VME%",
        actual: 0.196,
        budget: 0.1092,
        format: "percent",
    }
];