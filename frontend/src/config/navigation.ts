import {
  LayoutDashboard,
  Car,
  Globe,
  ChartNoAxesCombined,
  Radar,
  TrendingUp,
  BrainCircuit,
  Database,
  FileBarChart,
  FlaskConical
} from "lucide-react";

import type { NavigationGroup } from "../Types/navigation";

export const NavigationGroups: NavigationGroup[] = [
    {
        title: "PERFORMANCE",
        items: [
            {
                label: "Overview",
                icon: LayoutDashboard,
                path: "/",
            },
            {
                label: "Vehicles",
                icon: Car,
                path: "/vehicles",
            },
            {
                label: "Markets",
                icon: Globe,
                path: "/markets"
            },
            {
                label: "Analytics",
                icon: ChartNoAxesCombined,
                path: "/analytics",
            },
        ],
    },
    {
        title: "INTELLIGENCE",
        items: [
            {
                label: "Competitive Radar",
                icon: Radar,
                path:"/competitive-radar"
            },
            {
                label: "Economic Radar",
                icon: TrendingUp,
                path: "/economic-radar",
            },
            {
                label: "AI Intelligence",
                icon: BrainCircuit,
                path: "/ai-intelligence"
            },
            {
                label: "Forecasting Lab",
                icon: FlaskConical,
                path: "/forecasting-lab"
            },
        ],
    },
    {
        title: "MANAGEMENT",
        items: [
            {
                label: "Data Center",
                icon: Database,
                path: "/data-center",                
            },
            {
                label: "Report Studio",
                icon: FileBarChart,
                path: "/reports"
            },
        ],
    },
];


