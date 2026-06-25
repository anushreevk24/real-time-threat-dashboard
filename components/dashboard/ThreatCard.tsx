import { AlertTriangle, ShieldAlert, ShieldCheck, Activity } from "lucide-react";

type ThreatCardProps = {
  title: string;
  count: number;
};

export default function ThreatCard({
  title,
  count,
}: ThreatCardProps) {
  const getIcon = () => {
    switch (title) {
      case "Critical":
        return <AlertTriangle className="text-red-500" size={30} />;
      case "High":
        return <ShieldAlert className="text-orange-500" size={30} />;
      case "Medium":
        return <Activity className="text-yellow-400" size={30} />;
      default:
        return <ShieldCheck className="text-green-500" size={30} />;
    }
  };

  const getColor = () => {
    switch (title) {
      case "Critical":
        return "text-red-500";
      case "High":
        return "text-orange-400";
      case "Medium":
        return "text-yellow-400";
      default:
        return "text-green-400";
    }
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-cyan-400 transition duration-300 shadow-lg">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-400">{title}</p>

          <h2 className={`text-5xl font-bold mt-2 ${getColor()}`}>
            {count}
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Updated just now
          </p>
        </div>

        {getIcon()}
      </div>
    </div>
  );
}