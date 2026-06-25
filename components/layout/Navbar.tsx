import { Shield, Bell, UserCircle } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-slate-900 border-b border-slate-700 px-8 py-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="bg-slate-800 p-2 rounded-lg border border-slate-700">
          <Shield className="text-white" size={28} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-white">
            Threat Intelligence Dashboard
          </h1>

          <p className="text-sm text-slate-400">
            Real-Time Cybersecurity Monitoring
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded-full border border-slate-700">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

          <span className="text-green-400 font-semibold">
            LIVE
          </span>
        </div>

        <Bell
          className="text-slate-400 cursor-pointer hover:text-white transition"
          size={22}
        />

        <UserCircle
          className="text-slate-400 cursor-pointer hover:text-white transition"
          size={32}
        />
      </div>
    </nav>
  );
}