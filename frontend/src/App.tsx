
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

import Overview from "./pages/Overview";
import EconomicRadar from "./pages/EconomicRadar";
import Vehicles from "./pages/Vehicles";
import ForecastingLab from "./pages/forecastingLab";
import PlaceholderPage from "./pages/PlaceholderPage";
import Analytics from "./pages/Analytics";

import { checkHealth } from "./services/api";

import type { ApiStatus } from "./Types/api";

export default function App() {

  const [status, setStatus] =
    useState<ApiStatus>("Connecting");

    useEffect(() => {

      function VerifyConnection() {
        checkHealth()
        .then((data) => {
          setStatus(
            data.status === "online" ? "online" : "offline"
          );
        })
        .catch(() => {
          setStatus("offline");
        });
        console.log("10 seconds has passed. Checking the API status...")
      }

      VerifyConnection();

      const interval = setInterval(VerifyConnection, 10000);
      return () => clearInterval(interval)
    }, []);

  return (
    <MainLayout status={status}>

    <Routes>

      <Route path="/" element={<Overview />} />

      <Route path="/vehicles" element={<Vehicles />}/>

      <Route path="/markets" element={<PlaceholderPage title="Markets"/>} />

      <Route path="/analytics" element={<Analytics />} />

      <Route path="/competitive-radar" element={<PlaceholderPage title="Competitive Radar"/>} />

      <Route path="/economic-radar" element={<EconomicRadar/>} />

      <Route path="/ai-intelligence" element={<PlaceholderPage title="AI Intelligence"/>} />

      <Route path="forecasting-lab" element={<ForecastingLab/>} />

      <Route path="/data-center" element={<PlaceholderPage title="Data Center"/>} />

      <Route path="/reports" element={<PlaceholderPage title="Report Studio"/>} />

      <Route path="*" element={<PlaceholderPage title="Page not found"/>} />

    </Routes>

    </MainLayout>

  );
}
