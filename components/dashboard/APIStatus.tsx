"use client";

export default function APIStatus() {
  const apis = [
    {
      name: "VirusTotal",
      status: "Connected",
      color: "bg-green-500",
    },
    {
      name: "AbuseIPDB",
      status: "Connected",
      color: "bg-green-500",
    },
    {
      name: "AlienVault OTX",
      status: "Connected",
      color: "bg-green-500",
    },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6">
      <h2 className="text-xl font-bold mb-5">
        API Status
      </h2>

      <div className="space-y-4">
        {apis.map((api) => (
          <div
            key={api.name}
            className="flex items-center justify-between bg-slate-900 rounded-lg px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${api.color} animate-pulse`}
              />

              <span className="font-medium">
                {api.name}
              </span>
            </div>

            <span className="text-green-400 font-semibold">
              {api.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}