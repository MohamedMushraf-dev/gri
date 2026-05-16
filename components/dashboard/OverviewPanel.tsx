"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { AlertTriangle, TrendingUp, TrendingDown, Clock, CheckCircle, Users, Activity } from "lucide-react";
import { kpiData } from "@/lib/mockData";

const hourlyData = [
  { t: "6am",  n: 420  }, { t: "7am",  n: 680  }, { t: "8am",  n: 1240 },
  { t: "9am",  n: 2100 }, { t: "10am", n: 2890 }, { t: "11am", n: 3540 },
  { t: "12pm", n: 4210 }, { t: "1pm",  n: 5080 }, { t: "2pm",  n: 5920 },
  { t: "3pm",  n: 6740 }, { t: "4pm",  n: 7380 }, { t: "5pm",  n: 7950 },
  { t: "Now",  n: 8620 },
];

const deptData = [
  { dept: "Water Board",  total: 2840, resolved: 2190 },
  { dept: "PWD Roads",    total: 2104, resolved: 1540 },
  { dept: "Electricity",  total: 1876, resolved: 1620 },
  { dept: "Revenue",      total: 1342, resolved: 980  },
  { dept: "Health",       total: 980,  resolved: 810  },
  { dept: "Corporation",  total: 756,  resolved: 510  },
];

const statusPie = [
  { name: "Resolved",    value: 78.4, color: "#22c55e" },
  { name: "In Progress", value: 13.2, color: "#3b82f6" },
  { name: "Pending",     value: 5.8,  color: "#f59e0b" },
  { name: "Critical",    value: 2.6,  color: "#ef4444" },
];

function AnimatedNumber({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [displayed, setDisplayed] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const step = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return <>{displayed.toLocaleString("en-IN")}</>;
}

const colorMap = {
  blue:  { text: "text-blue-400",  iconBg: "bg-blue-500/10",  border: "border-blue-500/20"  },
  green: { text: "text-green-400", iconBg: "bg-green-500/10", border: "border-green-500/20" },
  red:   { text: "text-red-400",   iconBg: "bg-red-500/10",   border: "border-red-500/20"   },
  amber: { text: "text-amber-400", iconBg: "bg-amber-500/10", border: "border-amber-500/20" },
};

interface KpiCardProps {
  label: string; value: number; suffix?: string; sub: string;
  trend?: "up" | "down"; trendText?: string;
  color: keyof typeof colorMap; icon: React.ElementType; delay?: number;
}

function KpiCard({ label, value, suffix, sub, trend, trendText, color, icon: Icon, delay = 0 }: KpiCardProps) {
  const c = colorMap[color];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      className="card p-4 md:p-5 flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <div className={`w-9 h-9 md:w-10 md:h-10 rounded-xl ${c.iconBg} border ${c.border} flex items-center justify-center`}>
          <Icon size={16} className={c.text} />
        </div>
        {trend && trendText && (
          <div className={`flex items-center gap-1 text-xs font-semibold ${color === "red" && trend === "up" ? "text-red-400" : "text-green-400"}`}>
            {trend === "up" ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trendText}
          </div>
        )}
      </div>
      <div>
        <div className={`text-2xl md:text-3xl font-black ${c.text} leading-none`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <AnimatedNumber target={value} />
          {suffix && <span className="text-base md:text-lg ml-1">{suffix}</span>}
        </div>
        <div className="text-xs md:text-[13px] font-semibold text-white/70 mt-1.5">{label}</div>
        <div className="text-[11px] text-white/35 mt-0.5">{sub}</div>
      </div>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card px-3 py-2 text-xs shadow-xl">
      <div className="text-white/50 mb-0.5">{label}</div>
      <div className="font-bold text-blue-400">{payload[0].value.toLocaleString("en-IN")} grievances</div>
    </div>
  );
};

export default function OverviewPanel() {
  return (
    <div className="h-full flex flex-col gap-3 md:gap-4 overflow-y-auto">

      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex items-start md:items-center gap-3 px-4 py-3 rounded-xl bg-red-500/[0.08] border border-red-500/20 flex-shrink-0"
      >
        <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center flex-shrink-0 mt-0.5 md:mt-0">
          <AlertTriangle size={14} className="text-red-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-red-400">Active Emergency — Water Supply Crisis</div>
          <div className="text-xs text-white/40 mt-0.5 leading-relaxed">
            Salem district — 1,542 citizens without water. SLA breached 14 hours ago. PWD Officer notified.
          </div>
        </div>
        <button className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-bold flex-shrink-0 hover:bg-red-600 transition-colors cursor-pointer">
          View
        </button>
      </motion.div>

      {/* KPI Cards — 2 cols on mobile, 4 on xl */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 flex-shrink-0">
        <KpiCard label="Total Grievances Today" value={kpiData.totalToday} sub="Across all 38 districts"
          trend="up" trendText="+12% vs yesterday" color="blue" icon={Activity} delay={0} />
        <KpiCard label="Resolved Today" value={Math.round(kpiData.totalToday * 0.784)} suffix="%"
          sub="78.4% resolution rate" trend="up" trendText="+3.2% this week" color="green" icon={CheckCircle} delay={0.05} />
        <KpiCard label="Critical Issues" value={kpiData.criticalIssues} sub="Requiring immediate action"
          trend="up" trendText="+8 since morning" color="red" icon={AlertTriangle} delay={0.1} />
        <KpiCard label="Pending Assignment" value={1240} sub="Awaiting officer allocation"
          color="amber" icon={Clock} delay={0.15} />
      </div>

      {/* Charts — stacked on mobile, side-by-side on lg */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4 flex-shrink-0" style={{ minHeight: 220 }}>

        {/* Area chart — full width mobile, 2/3 desktop */}
        <div className="card p-4 md:p-5 flex flex-col lg:col-span-2" style={{ minHeight: 200 }}>
          <div className="flex items-center justify-between mb-3 md:mb-4 flex-shrink-0">
            <div>
              <div className="text-sm font-bold text-white/90">Grievances — Hour by Hour</div>
              <div className="text-xs text-white/35 mt-0.5 hidden md:block">Real-time intake across all channels</div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-400 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 blink" />
              Live
            </div>
          </div>
          <div className="flex-1" style={{ minHeight: 120 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)" }} />
                <Area type="monotone" dataKey="n" stroke="#3b82f6" strokeWidth={2} fill="url(#blueGrad)" dot={false}
                  activeDot={{ r: 4, fill: "#3b82f6", stroke: "#0c0c12", strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart */}
        <div className="card p-4 md:p-5 flex flex-col" style={{ minHeight: 200 }}>
          <div className="text-sm font-bold text-white/90 mb-1">Status Breakdown</div>
          <div className="text-xs text-white/35 mb-3 hidden md:block">All active grievances</div>
          <div className="flex-1 flex items-center justify-center" style={{ minHeight: 100 }}>
            <ResponsiveContainer width="100%" height={120}>
              <PieChart>
                <Pie data={statusPie} cx="50%" cy="50%" innerRadius={30} outerRadius={50} strokeWidth={0} dataKey="value">
                  {statusPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {statusPie.map(s => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: s.color }} />
                  <span className="text-xs text-white/55">{s.name}</span>
                </div>
                <span className="text-xs font-bold text-white/75 tabular-nums">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Department bars */}
      <div className="card p-4 md:p-5 flex-shrink-0">
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <div>
            <div className="text-sm font-bold text-white/90">Department Performance</div>
            <div className="text-xs text-white/35 mt-0.5 hidden md:block">Resolved vs. received today</div>
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={11} className="text-white/30" />
            <span className="text-xs text-white/30">6 depts</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
          {deptData.map(d => {
            const pct = Math.round((d.resolved / d.total) * 100);
            return (
              <div key={d.dept}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs md:text-sm font-medium text-white/75">{d.dept}</span>
                  <span className={`text-xs font-bold ${pct >= 75 ? "text-green-400" : "text-amber-400"}`}>{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: pct >= 75 ? "#22c55e" : "#f59e0b" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
