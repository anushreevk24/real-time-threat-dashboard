"use client";

import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

import { useThreatStore } from "@/store/threatStore";

export default function ThreatBarChart() {
  const { categories } = useThreatStore();

  return (
    <div className="bg-slate-800 rounded-xl p-6 h-[350px]">
      <h2 className="text-xl font-bold mb-4 text-white">
        Threat Categories
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={categories}>
          <XAxis dataKey="type" />
          <YAxis />
          <Tooltip />
          <Bar
            dataKey="count"
            fill="#06b6d4"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}