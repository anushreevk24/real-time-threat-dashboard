"use client";

import { useMemo } from "react";
import { useThreatStore } from "@/store/threatStore";

type Props = {
  severity?: string;
  category?: string;
};

export default function ThreatTable({
  severity = "All",
  category = "All",
}: Props) {
  const { liveThreats } = useThreatStore();

  const filteredThreats = useMemo(() => {
    return liveThreats.filter((threat) => {
      const severityMatch =
        severity === "All" || threat.severity === severity;

      const categoryMatch =
        category === "All" ||
        threat.source.toLowerCase().includes(category.toLowerCase());

      return severityMatch && categoryMatch;
    });
  }, [liveThreats, severity, category]);

  return (
    <div className="bg-slate-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4">
        Live Threat Feed
      </h2>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-slate-700 text-gray-400">
            <th className="py-3">IP Address</th>
            <th>Country</th>
            <th>Severity</th>
            <th>Source</th>
            <th>Last Seen</th>
          </tr>
        </thead>

        <tbody>
          {filteredThreats.map((threat, index) => (
            <tr
              key={index}
              className="border-b border-slate-700 hover:bg-slate-700"
            >
              <td className="py-4">{threat.ip}</td>
              <td>{threat.country}</td>

              <td>
                <span
                  className={`px-2 py-1 rounded font-semibold
                  ${
                    threat.severity === "Critical"
                      ? "bg-red-600"
                      : threat.severity === "High"
                      ? "bg-orange-500"
                      : threat.severity === "Medium"
                      ? "bg-yellow-500 text-black"
                      : "bg-green-600"
                  }`}
                >
                  {threat.severity}
                </span>
              </td>

              <td>{threat.source}</td>
              <td>{threat.time}</td>
            </tr>
          ))}

          {filteredThreats.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="text-center py-8 text-gray-400"
              >
                No threats found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}