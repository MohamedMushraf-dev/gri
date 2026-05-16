"use client";
import { motion } from "framer-motion";
import {
  BarChart3, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, MapPin
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, Cell, ZAxis, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";
import { districts } from "@/lib/mockData";
import { cn } from "@/lib/utils";

function getIntensityColor(intensity: number) {
  if (intensity >= 0.9) return "#ef4444";
  if (intensity >= 0.7) return "#f97316";
  if (intensity >= 0.5) return "#eab308";
  return "#22d3ee";
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass border border-cyan-500/20 rounded-lg px-3 py-2 text-sm">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color || "#22d3ee" }}>{p.name}: {p.value?.toLocaleString?.() ?? p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DistrictPanel() {
  const chartData = districts.map(d => ({
    name: d.name,
    total: d.totalGrievances,
    resolved: d.resolved,
    critical: d.critical,
    rate: d.resolutionRate,
    color: getIntensityColor(d.intensity),
  }));

  const radarData = [
    { metric: "Volume", value: 100 },
    { metric: "Critical %", value: 60 },
    { metric: "Resolution", value: 75 },
    { metric: "Speed", value: 68 },
    { metric: "Coverage", value: 82 },
  ];

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      <div className="flex-shrink-0">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart3 size={16} className="text-cyan-400" />
          District Analytics
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">Comparative analysis across all Tamil Nadu districts</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 flex-shrink-0">
        {districts.slice(0, 5).map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="glass border border-slate-800/60 rounded-xl p-3"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-base font-semibold text-white">{d.name}</span>
              <div className="w-2 h-2 rounded-full" style={{ background: getIntensityColor(d.intensity) }} />
            </div>
            <div className="text-xl font-black font-mono" style={{ color: getIntensityColor(d.intensity) }}>
              {d.totalGrievances.toLocaleString("en-IN")}
            </div>
            <div className="text-xs text-slate-500 mt-0.5">grievances</div>
            <div className="mt-2 w-full bg-slate-800 rounded-full h-1 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${d.resolutionRate}%` }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.05 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
              />
            </div>
            <div className="text-xs text-slate-600 mt-0.5">{d.resolutionRate}% resolved</div>
          </motion.div>
        ))}
      </div>

      <div className="panel-split">
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {/* Bar chart */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Grievance Volume by District</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="total" name="Total" radius={[3, 3, 0, 0]}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.color} opacity={0.8} />)}
                </Bar>
                <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[3, 3, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* District table */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">District Performance Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800/60">
                    {["Rank", "District", "Total", "Critical", "Resolved", "Rate", "Top Issue"].map(h => (
                      <th key={h} className="text-left text-xs text-slate-500 uppercase tracking-wider py-2 pr-4 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...districts].sort((a, b) => b.totalGrievances - a.totalGrievances).map((d, i) => (
                    <motion.tr
                      key={d.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors"
                    >
                      <td className="py-2 pr-4 text-slate-600 font-mono">#{i + 1}</td>
                      <td className="py-2 pr-4 text-white font-medium">{d.name}</td>
                      <td className="py-2 pr-4 font-mono text-white">{d.totalGrievances.toLocaleString("en-IN")}</td>
                      <td className="py-2 pr-4 font-mono text-red-400">{d.critical}</td>
                      <td className="py-2 pr-4 font-mono text-emerald-400">{d.resolved.toLocaleString("en-IN")}</td>
                      <td className="py-2 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-slate-800 rounded-full h-1 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" style={{ width: `${d.resolutionRate}%` }} />
                          </div>
                          <span className="font-mono text-slate-300">{d.resolutionRate}%</span>
                        </div>
                      </td>
                      <td className="py-2 pr-4 text-cyan-400">{d.topIssue}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Radar */}
        <div className="panel-sidebar space-y-3">
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Salem District Score</h3>
            <ResponsiveContainer width="100%" height={160}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1e3a5f" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#475569", fontSize: 9 }} />
                <Radar dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} strokeWidth={1.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Top Issues – All Districts</h3>
            {[
              { issue: "Water Supply", count: 8421, color: "#22d3ee" },
              { issue: "Road Damage", count: 5312, color: "#f97316" },
              { issue: "Sanitation", count: 4421, color: "#10b981" },
              { issue: "Electricity", count: 3891, color: "#eab308" },
              { issue: "Transport", count: 2341, color: "#818cf8" },
            ].map((item, i) => (
              <div key={item.issue} className="mb-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">{item.issue}</span>
                  <span className="text-white font-mono">{item.count.toLocaleString("en-IN")}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.count / 8500) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ background: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
