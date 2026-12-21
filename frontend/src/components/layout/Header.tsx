import { CircleUserRound } from "lucide-react";

import type { ApiStatus } from "../../Types/api";

import "./Header.css"

interface HeaderProps {
    status: ApiStatus;
}

export default function Header({ status }: HeaderProps) {
    return(
        <header className="app-header">
            <div className="header-brand">
                <h2>Performance Intelligence</h2>
                <span>Digital Finance Platform</span>
            </div>

            <div className="header-actions">

                <div className={`api-status ${status}`}>
                    <span className="status-indicatior" />
                    <span>API: {status.toUpperCase()}</span>
                </div>
            </div>

            <div className="header-user">
                <CircleUserRound size={28} />

                <div className="user-information">
                    <strong>Economic Studies Analyst</strong>
                    <span>Digital Finance</span>
                </div>
            </div>
        </header>
    );
}
