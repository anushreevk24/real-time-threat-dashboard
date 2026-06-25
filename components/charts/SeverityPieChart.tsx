"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useThreatStore } from "@/store/threatStore";

const COLORS = ["#ef4444", "#f97316", "#facc15", "#22c55e"];

export default function SeverityPieChart() {
  const { critical, high, medium, low } = useThreatStore();

  const data = [
    { name: "Critical", value: critical },
    { name: "High", value: high },
    { name: "Medium", value: medium },
    { name: "Low", value: low },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 h-[350px]">
      <h2 className="text-xl font-bold mb-4 text-white">
        Severity Distribution
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}