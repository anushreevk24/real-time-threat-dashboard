"use client";

type Props = {
  lastUpdated: string;
};

export default function DashboardHeader({ lastUpdated }: Props) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 flex items-center justify-between">

      <div>
        <h1 className="text-3xl font-bold">
          🛡️ Real-Time Threat Intelligence Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Live Cybersecurity Monitoring
        </p>
      </div>

      <div className="text-right">

        <div className="flex items-center gap-2 justify-end">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

          <span className="font-semibold text-green-400">
            LIVE
          </span>
        </div>

        <p className="text-gray-400 mt-2">
          Last Updated
        </p>

        <p className="font-semibold">
          {lastUpdated || "--:--:--"}
        </p>

      </div>

    </div>
  );
}