"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Zap, HardHat, Bus, Building2, HeartPulse, TrendingUp, TrendingDown, AlertTriangle, Clock } from "lucide-react";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from "recharts";
import { departments, type Department } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  Droplets, Zap, Construction: HardHat, Bus, Building2, HeartPulse,
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color?: string }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-cyan-500/20 rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color ?? "#22d3ee" }}>{p.name}: {p.value}</p>)}
    </div>
  );
};

function DeptCard({ dept, isSelected, onSelect, index }: { dept: Department; isSelected: boolean; onSelect: () => void; index: number }) {
  const Icon = iconMap[dept.icon] || Building2;
  const escalatedPct = Math.round((dept.escalated / dept.totalComplaints) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      onClick={onSelect}
      className={cn(
        "glass border rounded-xl p-3 md:p-4 cursor-pointer transition-all glass-hover",
        isSelected ? "border-cyan-500/40 bg-cyan-500/5 glow-cyan" : "border-slate-800/60"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: `${dept.color}20`, border: `1px solid ${dept.color}40` }}>
            <Icon size={15} style={{ color: dept.color }} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-white leading-tight truncate">{dept.name}</div>
            <div className="text-xs text-slate-500">{dept.totalComplaints.toLocaleString("en-IN")} total</div>
          </div>
        </div>
        <div className={cn("text-xs flex items-center gap-1 font-medium flex-shrink-0", dept.trend > 0 ? "text-emerald-400" : "text-red-400")}>
          {dept.trend > 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
          {Math.abs(dept.trend)}%
        </div>
      </div>

      <div className="mb-2">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-slate-500">Resolution</span>
          <span className="text-xs font-mono font-bold" style={{ color: dept.color }}>{dept.resolutionRate}%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${dept.resolutionRate}%` }}
            transition={{ delay: 0.3 + index * 0.05, duration: 0.8 }}
            className="h-full rounded-full" style={{ background: `linear-gradient(90deg,${dept.color}80,${dept.color})` }} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: "Resolved",  value: dept.resolved.toLocaleString("en-IN"), color: "text-emerald-400" },
          { label: "Pending",   value: dept.pending,  color: "text-amber-400" },
          { label: "Escalated", value: dept.escalated, color: "text-red-400" },
        ].map(m => (
          <div key={m.label} className="bg-slate-900/50 rounded-lg p-1.5 text-center">
            <div className={`text-xs md:text-sm font-mono font-bold ${m.color}`}>{m.value}</div>
            <div className="text-[10px] text-slate-600">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500">
        <div className="flex items-center gap-1"><Clock size={8} />Avg SLA: <span className="text-white">{dept.avgSLADays}d</span></div>
        <div className="flex items-center gap-1">
          <AlertTriangle size={8} className={escalatedPct > 5 ? "text-red-400" : "text-slate-600"} />
          <span className={escalatedPct > 5 ? "text-red-400" : ""}>{escalatedPct}% escalated</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function DepartmentPanel() {
  const [selected, setSelected] = useState<Department>(departments[0]);

  const radarData = [
    { metric: "Resolution", value: selected.resolutionRate },
    { metric: "Speed",      value: Math.max(0, 100 - selected.avgSLADays * 6) },
    { metric: "Volume",     value: Math.round((selected.totalComplaints / 5000) * 100) },
    { metric: "Efficiency", value: Math.round((1 - selected.escalated / selected.totalComplaints) * 100) },
    { metric: "Satisfaction", value: Math.round(selected.resolutionRate * 0.9) },
  ];

  const comparisonData = departments.map(d => ({
    name: d.name.split(" ")[0],
    resolved: d.resolutionRate,
    color: d.color,
  }));

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      <div className="flex-shrink-0">
        <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
          <Building2 size={15} className="text-cyan-400" />
          Department Analytics
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-0.5 hidden sm:block">Performance metrics across all government departments</p>
      </div>

      <div className="panel-split">
        {/* Department grid */}
        <div className="panel-main">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {departments.map((dept, i) => (
              <DeptCard key={dept.id} dept={dept} index={i}
                isSelected={selected.id === dept.id}
                onSelect={() => setSelected(dept)} />
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div className="panel-sidebar space-y-3">
          <motion.div key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="glass border border-cyan-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${selected.color}20`, border: `1px solid ${selected.color}40` }}>
                {(() => { const Ic = iconMap[selected.icon] || Building2; return <Ic size={17} style={{ color: selected.color }} />; })()}
              </div>
              <div>
                <div className="text-sm font-bold text-white">{selected.name}</div>
                <div className="text-xs text-slate-500">Performance Overview</div>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={150}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1e3a5f" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#475569", fontSize: 9 }} />
                <Radar dataKey="value" stroke={selected.color} fill={selected.color} fillOpacity={0.2} strokeWidth={1.5} />
              </RadarChart>
            </ResponsiveContainer>

            <div className="space-y-1.5 mt-2">
              {[
                { label: "Total",       value: selected.totalComplaints.toLocaleString("en-IN"), color: "text-white" },
                { label: "Resolved",    value: selected.resolved.toLocaleString("en-IN"),        color: "text-emerald-400" },
                { label: "Pending",     value: selected.pending,  color: "text-amber-400" },
                { label: "Escalated",   value: selected.escalated, color: "text-red-400" },
                { label: "Avg SLA",     value: `${selected.avgSLADays}d`, color: "text-blue-400" },
                { label: "Resolution",  value: `${selected.resolutionRate}%`, color: selected.color },
              ].map(m => (
                <div key={m.label} className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">{m.label}</span>
                  <span className={`font-mono font-semibold ${m.color}`}>{m.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Resolution Comparison</h3>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={comparisonData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="resolved" name="Resolved %" radius={[3, 3, 0, 0]}>
                  {comparisonData.map((_, i) => (
                    <Cell key={i} fill={departments[i].color} opacity={departments[i].id === selected.id ? 1 : 0.35} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
