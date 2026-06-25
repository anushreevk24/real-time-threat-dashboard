"use client";

import { RefreshCw } from "lucide-react";

type Props = {
  severity: string;
  setSeverity: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  refresh: () => void;
};

export default function FilterBar({
  severity,
  setSeverity,
  category,
  setCategory,
  refresh,
}: Props) {
  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 p-5 flex flex-wrap items-center justify-between gap-4">

      <div className="flex flex-wrap gap-4">

        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
        >
          <option value="All">All Severity</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 transition"
        >
          <option value="All">All Categories</option>
          <option value="Malware">Malware</option>
          <option value="Suspicious">Suspicious</option>
          <option value="Undetected">Undetected</option>
          <option value="Harmless">Harmless</option>
        </select>

      </div>

      <button
        onClick={refresh}
        className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-2 rounded-lg font-semibold transition-all duration-200 shadow"
      >
        <RefreshCw size={18} />
        Refresh
      </button>

    </div>
  );
}