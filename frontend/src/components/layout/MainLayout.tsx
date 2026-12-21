import type { ReactNode } from "react";

import type { ApiStatus } from "../../Types/api";

import Sidebar from "./Sidebar";
import Header from "./Header";

import "./MainLayout.css";

interface MainLayoutProps {
    children: ReactNode;
    status: ApiStatus;
}

export default function MainLayout({
    children,
    status,
}: MainLayoutProps) {

    return(

        <div className="main-layout">
            <Sidebar />

            <div className="main-workspace">
                <Header status={status} />

                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>

    );
}