"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Map, ZoomIn, ZoomOut, MapPin } from "lucide-react";
import { districts, type District } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const districtPositions: Record<string, { x: number; y: number }> = {
  chennai:      { x: 82, y: 12 },
  vellore:      { x: 68, y: 22 },
  kancheepuram: { x: 76, y: 28 },
  salem:        { x: 58, y: 35 },
  erode:        { x: 46, y: 42 },
  coimbatore:   { x: 36, y: 50 },
  tiruppur:     { x: 44, y: 54 },
  trichy:       { x: 62, y: 55 },
  madurai:      { x: 58, y: 70 },
  tirunelveli:  { x: 52, y: 84 },
};

function getHeatColor(i: number) {
  if (i >= 0.9) return "#ef4444";
  if (i >= 0.7) return "#f97316";
  if (i >= 0.5) return "#eab308";
  if (i >= 0.3) return "#22d3ee";
  return "#6b7280";
}

function getHeatGlow(i: number) {
  if (i >= 0.9) return "0 0 24px rgba(239,68,68,0.6)";
  if (i >= 0.7) return "0 0 20px rgba(249,115,22,0.5)";
  if (i >= 0.5) return "0 0 16px rgba(234,179,8,0.4)";
  if (i >= 0.3) return "0 0 12px rgba(34,211,238,0.4)";
  return "none";
}

export default function HeatmapPanel() {
  const [selected, setSelected] = useState<District | null>(null);
  const [zoom, setZoom]         = useState(1);
  const [filter, setFilter]     = useState("all");

  const filtered = filter === "all" ? districts : districts.filter(d =>
    filter === "critical" ? d.intensity >= 0.8 :
    filter === "high"     ? d.intensity >= 0.6 && d.intensity < 0.8 :
    d.intensity < 0.6
  );

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 flex-shrink-0">
        <div>
          <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <Map size={15} className="text-cyan-400" />
            Geo-Intelligence Heatmap
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-0.5 hidden sm:block">Tamil Nadu district-wise grievance density</p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {["all", "critical", "high", "moderate"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn(
                "text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer",
                filter === f ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30" : "bg-slate-800/50 text-slate-500 hover:text-slate-300"
              )}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Body: map + rankings — stacked on mobile, side-by-side on lg */}
      <div className="flex flex-col lg:flex-row gap-3 flex-1 min-h-0 overflow-hidden">

        {/* Map */}
        <div className="flex-1 relative glass border border-cyan-500/10 rounded-xl overflow-hidden min-h-[280px] md:min-h-0">
          <div className="absolute inset-0 grid-bg opacity-50" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full" style={{ transform: `scale(${zoom})`, transition: "transform 0.3s" }}>
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid meet">
                <path d="M78 8 L88 15 L90 25 L85 35 L88 45 L84 55 L80 65 L75 75 L68 82 L60 90 L52 95 L45 92 L40 85 L38 75 L42 65 L38 55 L32 48 L28 40 L30 32 L36 25 L42 18 L50 12 L60 8 Z"
                  fill="none" stroke="#22d3ee" strokeWidth="0.5" />
              </svg>

              {districts.map(district => {
                const pos = districtPositions[district.id];
                if (!pos) return null;
                const color = getHeatColor(district.intensity);
                const glow  = getHeatGlow(district.intensity);
                const size  = 8 + district.intensity * 16;
                const isSelected = selected?.id === district.id;
                const isFiltered = filtered.some(d => d.id === district.id);

                return (
                  <motion.button key={district.id}
                    onClick={() => setSelected(isSelected ? null : district)}
                    className="absolute cursor-pointer"
                    style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%,-50%)", opacity: isFiltered ? 1 : 0.2 }}
                    whileHover={{ scale: 1.3 }} whileTap={{ scale: 0.9 }}
                  >
                    {district.intensity >= 0.8 && (
                      <motion.div className="absolute rounded-full border-2"
                        style={{ borderColor: color, width: size * 2.5, height: size * 2.5, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}
                        animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }} />
                    )}
                    <div className="rounded-full transition-all"
                      style={{ width: isSelected ? size * 1.5 : size, height: isSelected ? size * 1.5 : size, background: color, boxShadow: glow, border: isSelected ? "2px solid white" : `1.5px solid ${color}` }} />
                    <div className="absolute text-xs font-semibold whitespace-nowrap pointer-events-none"
                      style={{ color, top: size + 3, left: "50%", transform: "translateX(-50%)", textShadow: "0 1px 4px rgba(0,0,0,0.8)", fontSize: 9 }}>
                      {district.name}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Zoom controls */}
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            {[{ icon: ZoomIn, fn: () => setZoom(z => Math.min(z + 0.2, 1.8)) }, { icon: ZoomOut, fn: () => setZoom(z => Math.max(z - 0.2, 0.6)) }].map(({ icon: Icon, fn }) => (
              <button key={fn.toString()} onClick={fn} className="w-7 h-7 glass border border-cyan-500/20 rounded-lg flex items-center justify-center hover:border-cyan-500/50 transition-all cursor-pointer">
                <Icon size={12} className="text-slate-400" />
              </button>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 glass border border-slate-800/60 rounded-lg p-2">
            <div className="text-[10px] text-slate-500 mb-1.5 uppercase tracking-wider">Intensity</div>
            {[
              { label: "Critical", color: "#ef4444" },
              { label: "High",     color: "#f97316" },
              { label: "Medium",   color: "#eab308" },
              { label: "Low",      color: "#22d3ee" },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5 mb-0.5">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: l.color }} />
                <span className="text-[10px] text-slate-400">{l.label}</span>
              </div>
            ))}
          </div>

          {/* Selected popup */}
          <AnimatePresence>
            {selected && (
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-3 left-3 w-52 glass border border-cyan-500/20 rounded-xl p-3 shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-white text-sm flex items-center gap-1.5">
                    <MapPin size={11} className="text-cyan-400" />
                    {selected.name}
                  </div>
                  <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white text-xs cursor-pointer">✕</button>
                </div>
                <div className="space-y-1.5">
                  {[
                    { label: "Grievances",   value: selected.totalGrievances.toLocaleString("en-IN"), color: "text-white" },
                    { label: "Critical",     value: selected.critical,     color: "text-red-400" },
                    { label: "Resolution",   value: `${selected.resolutionRate}%`, color: "text-emerald-400" },
                    { label: "Top Issue",    value: selected.topIssue,     color: "text-cyan-400" },
                  ].map(s => (
                    <div key={s.label} className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">{s.label}</span>
                      <span className={`font-medium ${s.color}`}>{s.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* District rankings — horizontal scroll on mobile, vertical sidebar on lg */}
        <div className="lg:w-60 flex-shrink-0 overflow-y-auto overflow-x-hidden space-y-1.5">
          <div className="text-xs text-slate-600 uppercase tracking-wider px-1 mb-2 hidden lg:block">District Rankings</div>
          {/* Mobile: horizontal scroll cards */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {[...districts].sort((a, b) => b.totalGrievances - a.totalGrievances).map((d, i) => (
              <motion.button key={d.id}
                onClick={() => setSelected(selected?.id === d.id ? null : d)}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className={cn(
                  "flex-shrink-0 w-48 lg:w-full glass border rounded-lg p-2.5 text-left transition-all glass-hover cursor-pointer",
                  selected?.id === d.id ? "border-cyan-500/40 bg-cyan-500/5" : "border-slate-800/60"
                )}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono text-slate-600 w-4">#{i + 1}</span>
                    <span className="text-sm font-semibold text-white">{d.name}</span>
                  </div>
                  <div className="w-2 h-2 rounded-full" style={{ background: getHeatColor(d.intensity) }} />
                </div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-mono">{d.totalGrievances.toLocaleString("en-IN")}</span>
                  <span className="text-red-400 font-mono">{d.critical} critical</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${d.resolutionRate}%`, background: "linear-gradient(90deg,#10b981,#22d3ee)" }} />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
