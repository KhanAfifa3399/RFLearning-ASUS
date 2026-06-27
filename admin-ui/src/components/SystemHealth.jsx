import { useEffect, useState } from "react";
import { getToken } from "../utils/auth";

export default function SystemHealth() {
  const [health, setHealth] = useState([]);

  useEffect(() => {
    const loadHealth = async () => {
      const res = await fetch(
        "http://localhost:5000/api/v1/dashboard/system-health",
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        },
      );

      const data = await res.json();
console.log(data);
      setHealth([
        ["API Status", data.api],
        ["Database", data.database],
        ["Storage", data.storage],
        ["Server", data.server],
        ["Environment", data.environment],
        ["Version", data.version],
      ]);
    };

    loadHealth();
  }, []);
  return (
    <div className="bg-white border border-slate-200 rounded shadow-sm p-6">
      <div className="mb-6">
        <h2 className="font-semibold text-slate-800">System Health</h2>

        <p className="text-sm text-slate-400 mt-1">
          Current infrastructure status
        </p>
      </div>

      <div className="space-y-5">
        {health.map(([label, value], index) => (
          <div key={index} className="flex justify-between">
            <span className="text-slate-600">{label}</span>

            <span
              className={`font-medium ${
                value === "Healthy" ||
                value === "Connected" ||
                value === "Available" ||
                value === "Running"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
