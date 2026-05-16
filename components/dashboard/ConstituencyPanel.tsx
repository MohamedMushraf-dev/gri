"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users, MapPin, TrendingUp, TrendingDown, AlertTriangle,
  CheckCircle, Star, BarChart3, Clock, ArrowRight
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell, PieChart, Pie
} from "recharts";
import { constituencyData, categoryDistribution, weeklyTrend, districts } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass border border-cyan-500/20 rounded-lg px-3 py-2 text-sm">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color || "#22d3ee" }}>{p.name}: {p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ConstituencyPanel() {
  const [selectedDistrict, setSelectedDistrict] = useState("Salem");

  const topIssues = [
    { issue: "Water Supply Failure", count: 521, pct: 35, trend: "up" },
    { issue: "Road Damage / Potholes", count: 312, pct: 21, trend: "stable" },
    { issue: "Garbage Accumulation", count: 234, pct: 16, trend: "up" },
    { issue: "Street Light Outage", count: 189, pct: 13, trend: "down" },
    { issue: "Electricity Disruption", count: 167, pct: 11, trend: "stable" },
  ];

  const deptPerf = [
    { dept: "Water Board", score: 62, color: "#22d3ee" },
    { dept: "PWD", score: 74, color: "#f97316" },
    { dept: "Municipal", score: 71, color: "#10b981" },
    { dept: "TNEB", score: 88, color: "#eab308" },
    { dept: "Transport", score: 79, color: "#818cf8" },
  ];

  const totalGrievances = constituencyData.reduce((a, c) => a + c.grievances, 0);
  const totalResolved = constituencyData.reduce((a, c) => a + c.resolved, 0);
  const avgScore = (constituencyData.reduce((a, c) => a + c.score, 0) / constituencyData.length).toFixed(1);

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Users size={16} className="text-cyan-400" />
            Constituency Intelligence View
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">MLA / Collector dashboard – granular constituency-level analytics</p>
        </div>
        {/* District selector */}
        <div className="flex items-center gap-2">
          {districts.slice(0, 5).map(d => (
            <button
              key={d.id}
              onClick={() => setSelectedDistrict(d.name)}
              className={cn(
                "text-xs px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer",
                selectedDistrict === d.name
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  : "bg-slate-800/50 text-slate-500 hover:text-slate-300"
              )}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* District KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 flex-shrink-0">
        {[
          { label: "Total Grievances", value: totalGrievances.toLocaleString("en-IN"), icon: BarChart3, color: "text-cyan-400" },
          { label: "Resolved", value: totalResolved.toLocaleString("en-IN"), icon: CheckCircle, color: "text-emerald-400" },
          { label: "Constituencies", value: "11", icon: MapPin, color: "text-purple-400" },
          { label: "Avg. Score", value: avgScore + "/100", icon: Star, color: "text-amber-400" },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass border border-slate-800/60 rounded-xl p-3"
          >
            <kpi.icon size={13} className={`${kpi.color} mb-2`} />
            <div className={`text-xl font-black font-mono ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{kpi.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="panel-split">
        {/* Constituency List */}
        <div className="panel-sidebar space-y-1.5">
          <div className="text-xs text-slate-600 uppercase tracking-wider px-1 mb-2">{selectedDistrict} – 11 Constituencies</div>
          {constituencyData.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass border border-slate-800/60 rounded-xl p-3 glass-hover cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-base font-semibold text-white">{c.name}</div>
                <div className={cn(
                  "text-xs font-mono font-bold",
                  c.score >= 85 ? "text-emerald-400" : c.score >= 75 ? "text-amber-400" : "text-red-400"
                )}>
                  {c.score}
                </div>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.score}%` }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.7 }}
                  className={cn(
                    "h-full rounded-full",
                    c.score >= 85 ? "bg-emerald-500" : c.score >= 75 ? "bg-amber-500" : "bg-red-500"
                  )}
                />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">{c.grievances} grievances</span>
                <span className="text-emerald-400">{c.resolved} resolved</span>
                {c.critical > 0 && (
                  <span className="text-red-400 flex items-center gap-0.5">
                    <AlertTriangle size={8} />{c.critical} critical
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Analytics */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {/* Top Issues */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Top Recurring Issues – {selectedDistrict}</h3>
            <div className="space-y-2.5">
              {topIssues.map((issue, i) => (
                <div key={issue.issue} className="flex items-center gap-3">
                  <div className="w-4 text-xs font-bold text-slate-600">#{i + 1}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-300">{issue.issue}</span>
                      <div className="flex items-center gap-2">
                        {issue.trend === "up" && <TrendingUp size={9} className="text-red-400" />}
                        {issue.trend === "down" && <TrendingDown size={9} className="text-emerald-400" />}
                        <span className="text-xs font-mono text-white">{issue.count}</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${issue.pct}%` }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.7 }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 w-8 text-right">{issue.pct}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2-column row */}
          <div className="grid grid-cols-2 gap-3">
            {/* Weekly trend */}
            <div className="glass border border-cyan-500/10 rounded-xl p-4">
              <h3 className="text-base font-semibold text-white mb-3">Weekly Trend</h3>
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={weeklyTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="grievances" name="Grievances" stroke="#22d3ee" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Dept Performance */}
            <div className="glass border border-cyan-500/10 rounded-xl p-4">
              <h3 className="text-base font-semibold text-white mb-3">Dept. Performance</h3>
              <div className="space-y-2">
                {deptPerf.map(d => (
                  <div key={d.dept} className="flex items-center gap-2">
                    <div className="text-xs text-slate-400 w-20 truncate">{d.dept}</div>
                    <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${d.score}%` }}
                        transition={{ duration: 0.8 }}
                        className="h-full rounded-full"
                        style={{ background: d.color }}
                      />
                    </div>
                    <div className="text-xs font-mono" style={{ color: d.color }}>{d.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Constituency bar chart */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Grievances by Constituency</h3>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={constituencyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false}
                  tickFormatter={v => v.split(" ")[0]} />
                <YAxis tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="grievances" name="Total" fill="#22d3ee" radius={[2, 2, 0, 0]} opacity={0.8} />
                <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[2, 2, 0, 0]} opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Escalation Alerts */}
          <div className="glass border border-orange-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={13} className="text-orange-400" />
              <h3 className="text-base font-semibold text-white">Escalation Alerts</h3>
              <span className="ml-auto text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">3 active</span>
            </div>
            <div className="space-y-2">
              {[
                { const: "Salem East", issue: "Water supply – SLA breach in 4h", severity: "critical" },
                { const: "Omalur", issue: "Road damage – unattended 12 days", severity: "high" },
                { const: "Salem West", issue: "Garbage – dengue risk flagged", severity: "high" },
              ].map((a, i) => (
                <div key={i} className={cn(
                  "p-2.5 rounded-lg border flex items-center justify-between",
                  a.severity === "critical" ? "bg-red-500/5 border-red-500/20" : "bg-orange-500/5 border-orange-500/20"
                )}>
                  <div>
                    <div className="text-base font-semibold text-white">{a.const}</div>
                    <div className="text-xs text-slate-400">{a.issue}</div>
                  </div>
                  <button className="text-xs text-cyan-400 flex items-center gap-1 cursor-pointer hover:text-cyan-300">
                    Act <ArrowRight size={9} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
