"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, AlertOctagon, TrendingUp, Lightbulb, Zap,
  MapPin, Users, Clock, ArrowRight, Activity, Cpu,
  Target, Shield, BarChart3
} from "lucide-react";
import { aiInsights } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";

const predictionData = [
  { hour: "-48h", actual: 210, predicted: null },
  { hour: "-36h", actual: 287, predicted: null },
  { hour: "-24h", actual: 412, predicted: null },
  { hour: "-12h", actual: 589, predicted: null },
  { hour: "Now", actual: 748, predicted: 748 },
  { hour: "+12h", actual: null, predicted: 1020 },
  { hour: "+24h", actual: null, predicted: 1340 },
  { hour: "+36h", actual: null, predicted: 1890 },
  { hour: "+48h", actual: null, predicted: 2410 },
  { hour: "+72h", actual: null, predicted: 3120 },
];

const efficiencyData = [
  { metric: "Cluster Accuracy", value: 96.8, benchmark: 80 },
  { metric: "Dedup Rate", value: 68.4, benchmark: 60 },
  { metric: "Auto-routing", value: 91.2, benchmark: 85 },
  { metric: "Resolution Pred.", value: 88.7, benchmark: 75 },
  { metric: "Sentiment Acc.", value: 94.1, benchmark: 80 },
];

const typeConfig: Record<string, { icon: React.ElementType; color: string; bg: string; label: string }> = {
  prediction: { icon: TrendingUp, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20", label: "Prediction" },
  alert: { icon: AlertOctagon, color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20", label: "Alert" },
  efficiency: { icon: BarChart3, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", label: "Efficiency" },
  opportunity: { icon: Lightbulb, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", label: "Opportunity" },
};

function InsightCard({ insight, index }: { insight: typeof aiInsights[0]; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const config = typeConfig[insight.type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass border ${config.bg} rounded-xl overflow-hidden cursor-pointer transition-all`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className={`w-8 h-8 rounded-lg ${config.bg} border flex items-center justify-center flex-shrink-0 mt-0.5`}>
            <Icon size={14} className={config.color} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className={`text-xs font-bold uppercase tracking-wider ${config.color} mb-1`}>{config.label}</div>
                <div className="text-xl font-bold text-white leading-snug">{insight.title}</div>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className={`text-xs font-mono font-bold ${insight.confidence >= 90 ? "text-red-400" : "text-amber-400"}`}>
                  {insight.confidence}%
                </div>
                <div className="text-xs text-slate-500">confidence</div>
              </div>
            </div>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-sm text-slate-400 leading-relaxed mt-2">{insight.description}</p>

                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock size={9} />
                      <span>Timeframe: <span className={config.color}>{insight.timeframe}</span></span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Users size={9} />
                      <span>{insight.affectedPop.toLocaleString("en-IN")} at risk</span>
                    </div>
                  </div>

                  <div className="mt-3 p-2.5 bg-slate-900/60 rounded-lg border border-slate-800/60">
                    <div className="text-xs text-slate-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Zap size={8} className="text-cyan-400" /> Recommended Action
                    </div>
                    <p className="text-sm text-cyan-300 leading-relaxed">{insight.action}</p>
                  </div>

                  <div className="flex gap-2 mt-3">
                    <button className={`flex-1 text-sm font-bold py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#050b1a] transition-all cursor-pointer shadow-lg shadow-cyan-500/20`}>
                      Take Action
                    </button>
                    <button className="flex-1 text-sm font-semibold py-3 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white transition-all cursor-pointer">
                      Dismiss
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

let aiThoughts = [
  "Analyzing 847 new grievances from WhatsApp channel...",
  "Detected correlation: Drainage complaints ↑ 34% post-rainfall forecast",
  "Cluster CLU-WSB-SAL-0012 severity upgrading to CRITICAL...",
  "Recommendation: Deploy tanker fleet to Salem Zone 3 immediately",
  "Social media sentiment analysis complete – 89% negative on water issues",
  "Predicting 2,400 grievances in next 72h if Salem water not resolved",
  "Auto-routing 312 grievances to Water Supply Board...",
  "Pattern detected: Recurring electricity outage in Erode every Monday",
  "Generating district-wise resource allocation recommendations...",
  "Cross-referencing 1,542 Salem water complaints with infrastructure map...",
];

export default function AIInsightsPanel() {
  const [thoughtIdx, setThoughtIdx] = useState(0);
  const [govScore, setGovScore] = useState(74.2);

  useEffect(() => {
    const t = setInterval(() => {
      setThoughtIdx(i => (i + 1) % aiThoughts.length);
    }, 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Brain size={16} className="text-cyan-400 blink" />
            AI Governance Intelligence
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">Predictive insights · Risk detection · Efficiency recommendations</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full blink" />
          <span className="text-sm text-cyan-400 font-medium">AI Engine Active</span>
        </div>
      </div>

      {/* AI Thinking stream */}
      <div className="glass border border-cyan-500/10 rounded-xl p-3 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <Cpu size={12} className="text-cyan-400 blink" />
          <span className="text-xs text-slate-500 uppercase tracking-wider">AI Processing Stream</span>
          <div className="ml-auto flex gap-0.5">
            {[1, 2, 3].map(i => (
              <motion.div
                key={i}
                className="w-1 h-1 bg-cyan-400 rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
              />
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={thoughtIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="text-sm text-cyan-300/80 font-mono"
          >
            ◈ {aiThoughts[thoughtIdx]}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="panel-split">
        {/* Insights List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          <div className="text-xs text-slate-600 uppercase tracking-wider mb-2">Active Intelligence ({aiInsights.length} insights)</div>
          {aiInsights.map((insight, i) => (
            <InsightCard key={insight.id} insight={insight} index={i} />
          ))}
        </div>

        {/* Right panel */}
        <div className="panel-sidebar space-y-3">
          {/* Governance Score */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Governance Efficiency</div>
                <div className="text-sm text-slate-400">AI Composite Score</div>
              </div>
              <Shield size={16} className="text-cyan-400" />
            </div>
            <div className="flex items-end gap-3 mb-3">
              <div className="text-4xl font-black font-mono text-white">{govScore.toFixed(1)}</div>
              <div className="text-sm text-slate-500 mb-1.5">/100</div>
              <div className="ml-auto text-sm text-amber-400 flex items-center gap-1">
                <TrendingUp size={10} /> +2.3 this week
              </div>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${govScore}%` }}
                transition={{ duration: 1.5 }}
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-cyan-500 to-emerald-500"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "Speed", score: 72 },
                { label: "Coverage", score: 84 },
                { label: "Quality", score: 68 },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <div className="text-base font-black font-mono text-white">{s.score}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Prediction Chart */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="text-base font-semibold text-white mb-1">Salem Water – Volume Prediction</div>
            <div className="text-xs text-slate-500 mb-3">Historical + 72h forecast</div>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={predictionData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="hour" tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 8 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#0a1628", border: "1px solid rgba(34,211,238,0.2)", borderRadius: 8, fontSize: 10 }} />
                <ReferenceLine x="Now" stroke="#22d3ee" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="actual" stroke="#22d3ee" strokeWidth={2} dot={false} connectNulls={false} />
                <Line type="monotone" dataKey="predicted" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 3" dot={false} connectNulls={false} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 text-xs mt-1">
              <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-cyan-400" /> Actual</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-0.5 bg-red-400 border-dashed" style={{ borderTop: "2px dashed #ef4444", height: 0 }} /> Predicted</div>
            </div>
          </div>

          {/* AI Performance */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="text-base font-semibold text-white mb-3">AI Model Performance</div>
            <div className="space-y-2">
              {efficiencyData.map(e => (
                <div key={e.metric}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400">{e.metric}</span>
                    <span className="font-mono text-white">{e.value}%</span>
                  </div>
                  <div className="relative w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="absolute h-full bg-slate-700 rounded-full" style={{ width: `${e.benchmark}%` }} />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${e.value}%` }}
                      transition={{ duration: 1 }}
                      className="absolute h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
