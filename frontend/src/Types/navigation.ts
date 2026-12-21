import type { LucideIcon } from "lucide-react";

export interface NavigationItemData {
    label: string;
    icon: LucideIcon;
    path: string;
}

export interface NavigationGroup {
    title: string;
    items: NavigationItemData[];
}

