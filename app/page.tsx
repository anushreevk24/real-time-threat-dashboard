"use client";

import { useEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import APIStatus from "@/components/dashboard/APIStatus";
import FilterBar from "@/components/filters/FilterBar";

import ThreatCard from "@/components/dashboard/ThreatCard";
import SeverityPieChart from "@/components/charts/SeverityPieChart";
import ThreatBarChart from "@/components/charts/ThreatBarChart";
import ThreatTable from "@/components/table/ThreatTable";

import { useThreatStore } from "@/store/threatStore";

export default function Home() {
  const {
    critical,
    high,
    medium,
    low,
    fetchThreats,
    lastUpdated,
    loading,
    error,
  } = useThreatStore();

  const [severity, setSeverity] = useState("All");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchThreats();

    const interval = setInterval(() => {
      fetchThreats();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchThreats]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {loading && (
        <div className="bg-cyan-900 text-cyan-200 p-4 text-center font-semibold">
          🔄 Loading latest threat intelligence...
        </div>
      )}

      {error && (
        <div className="bg-red-900 text-red-200 p-4 text-center font-semibold">
          ⚠️ {error}
        </div>
      )}

      <div className="p-8 space-y-8">
        <DashboardHeader lastUpdated={lastUpdated} />

        <FilterBar
          severity={severity}
          setSeverity={setSeverity}
          category={category}
          setCategory={setCategory}
          refresh={fetchThreats}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <ThreatCard title="Critical" count={critical} />
          <ThreatCard title="High" count={high} />
          <ThreatCard title="Medium" count={medium} />
          <ThreatCard title="Low" count={low} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SeverityPieChart />
          <ThreatBarChart />
          <APIStatus />
        </div>

        <ThreatTable
          severity={severity}
          category={category}
        />
      </div>
    </main>
  );
}