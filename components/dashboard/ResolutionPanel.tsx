"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle, ArrowRight, Bell, MessageSquare,
  Smartphone, Globe, Send, Zap, Clock, FileCheck, GitMerge,
  Cpu, UserCheck, AlertTriangle, Activity, ArrowRight as Chev,
} from "lucide-react";
import { resolutionPipeline, aiClusters } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const stages = [
  { key: "received",     label: "Received",        icon: FileCheck,     color: "text-slate-400",   bg: "bg-slate-500/10 border-slate-500/20"   },
  { key: "ai_processed", label: "AI Analysed",     icon: Cpu,           color: "text-cyan-400",    bg: "bg-cyan-500/10 border-cyan-500/20"     },
  { key: "clustered",    label: "Clustered",       icon: GitMerge,      color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/20" },
  { key: "assigned",     label: "Assigned",        icon: UserCheck,     color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/20"     },
  { key: "escalated",    label: "Escalated",       icon: AlertTriangle, color: "text-red-400",     bg: "bg-red-500/10 border-red-500/20"       },
  { key: "in_progress",  label: "In Progress",     icon: Activity,      color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/20"   },
  { key: "resolved",     label: "Resolved",        icon: CheckCircle,   color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20"},
  { key: "notified",     label: "Citizen Notified",icon: Bell,          color: "text-purple-400",  bg: "bg-purple-500/10 border-purple-500/20" },
];

const notifChannels = [
  { type: "sms",       icon: MessageSquare, color: "text-green-400",   bg: "bg-green-500/10",   label: "SMS",        count: 8421 },
  { type: "whatsapp",  icon: Smartphone,    color: "text-emerald-400", bg: "bg-emerald-500/10", label: "WhatsApp",   count: 6234 },
  { type: "push",      icon: Bell,          color: "text-indigo-400",  bg: "bg-indigo-500/10",  label: "Push Notif", count: 4102 },
  { type: "web",       icon: Globe,         color: "text-cyan-400",    bg: "bg-cyan-500/10",    label: "Web Portal", count: 2891 },
];

function MassResolutionDemo() {
  const [phase, setPhase] = useState<"idle" | "resolving" | "notifying" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const cluster = aiClusters[0];

  const startDemo = () => {
    setPhase("resolving");
    setProgress(0);
    let p = 0;
    const t = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 50) {
        clearInterval(t);
        setPhase("notifying");
        let p2 = 50;
        const t2 = setInterval(() => {
          p2 += 2;
          setProgress(p2);
          if (p2 >= 100) { clearInterval(t2); setPhase("done"); }
        }, 40);
      }
    }, 40);
  };

  return (
    <div className="glass border border-cyan-500/15 rounded-xl p-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-emerald-400" />
        </div>
        <div>
          <div className="text-sm font-bold text-white">Mass Resolution Engine</div>
          <div className="text-xs text-slate-500">Resolve cluster → Auto-notify all citizens</div>
        </div>
      </div>

      <div className="bg-slate-900/60 rounded-lg p-3 mb-4 text-sm">
        <div className="flex items-center justify-between mb-1.5">
          <div className="font-semibold text-white truncate">{cluster.title}</div>
          <div className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full flex-shrink-0 ml-2">CRITICAL</div>
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-slate-400">
          <span><span className="text-white font-mono">{cluster.totalGrievances.toLocaleString("en-IN")}</span> grievances</span>
          <span><span className="text-white font-mono">{cluster.affectedPopulation.toLocaleString("en-IN")}</span> affected</span>
        </div>
      </div>

      {phase === "idle" ? (
        <button onClick={startDemo}
          className="w-full py-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold rounded-lg hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer">
          <Zap size={13} />Execute Mass Resolution
        </button>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className={phase === "resolving" ? "text-amber-400" : phase === "notifying" ? "text-cyan-400" : "text-emerald-400"}>
              {phase === "resolving" ? "⚡ Marking resolved..." : phase === "notifying" ? "📣 Notifying citizens..." : "✓ Complete!"}
            </span>
            <span className="font-mono text-white">{progress}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <motion.div animate={{ width: `${progress}%` }}
              className={cn("h-full rounded-full transition-all",
                phase === "resolving" ? "bg-gradient-to-r from-amber-500 to-orange-500" :
                phase === "notifying" ? "bg-gradient-to-r from-cyan-500 to-indigo-500" :
                "bg-gradient-to-r from-emerald-500 to-cyan-500")} />
          </div>
          {phase === "done" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 gap-2">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 text-center">
                <div className="text-base font-black text-emerald-400 font-mono">{cluster.totalGrievances.toLocaleString("en-IN")}</div>
                <div className="text-[10px] text-slate-500">Resolved</div>
              </div>
              <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-2 text-center">
                <div className="text-base font-black text-cyan-400 font-mono">{cluster.affectedPopulation.toLocaleString("en-IN")}</div>
                <div className="text-[10px] text-slate-500">Notified</div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ResolutionPanel() {
  const pipeline = resolutionPipeline as Record<string, number>;

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      <div className="flex-shrink-0">
        <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
          <CheckCircle size={15} className="text-emerald-400" />
          Resolution Workflow & Citizen Communication
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-0.5 hidden sm:block">8-stage pipeline · Mass resolution · Multi-channel notifications</p>
      </div>

      <div className="panel-split">
        {/* Main content */}
        <div className="panel-main space-y-3">
          {/* Pipeline stages — horizontal scroll */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-4">Resolution Pipeline – Today</h3>
            <div className="flex items-stretch gap-1 overflow-x-auto pb-2">
              {stages.map((stage, i) => {
                const Icon = stage.icon;
                const count = pipeline[stage.key] ?? 0;
                return (
                  <div key={stage.key} className="flex items-stretch flex-shrink-0">
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      className={`flex flex-col items-center p-2 md:p-2.5 rounded-xl border ${stage.bg} min-w-[70px] md:min-w-[80px] gap-1`}>
                      <Icon size={13} className={stage.color} />
                      <div className={`text-sm md:text-base font-black font-mono ${stage.color}`}>{count.toLocaleString("en-IN")}</div>
                      <div className="text-[9px] md:text-[10px] text-slate-500 text-center leading-tight">{stage.label}</div>
                    </motion.div>
                    {i < stages.length - 1 && (
                      <div className="flex items-center px-0.5">
                        <Chev size={10} className="text-slate-700" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <MassResolutionDemo />

          {/* Notification channels */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Send size={13} className="text-cyan-400" />
              <h3 className="text-sm font-semibold text-white">Citizen Communication Channels</h3>
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {notifChannels.map(n => {
                const Icon = n.icon;
                return (
                  <div key={n.type} className={`${n.bg} border border-slate-700/30 rounded-xl p-3 flex items-center gap-2.5`}>
                    <div className="w-8 h-8 rounded-lg bg-slate-900/60 flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className={n.color} />
                    </div>
                    <div>
                      <div className={`text-sm font-black font-mono ${n.color}`}>{n.count.toLocaleString("en-IN")}</div>
                      <div className="text-[10px] text-slate-500">{n.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className="text-[10px] text-slate-600 uppercase tracking-wider">Recent Citizen Notifications</div>
              {[
                { msg: "Your grievance GRV-089410 resolved. Electricity restored in Erode Zone.", time: "2 min ago", channel: "SMS" },
                { msg: "நீர் வழங்கல் பிரச்சினை தீர்க்கப்படும். 4 மணி நேரத்தில் தண்ணீர் வரும்.", time: "8 min ago", channel: "WhatsApp" },
                { msg: "Your road complaint assigned to PWD Team 3 – Coimbatore.", time: "15 min ago", channel: "Push" },
              ].map((n, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
                  className="bg-slate-900/50 border border-slate-800/60 rounded-lg p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-600 uppercase tracking-wider mb-0.5">{n.channel}</div>
                      <p className="text-xs text-slate-300 leading-relaxed">{n.msg}</p>
                    </div>
                    <span className="text-[10px] text-slate-600 whitespace-nowrap flex-shrink-0 flex items-center gap-1">
                      <Clock size={8} />{n.time}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar stats */}
        <div className="panel-sidebar space-y-3">
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Citizen Satisfaction</h3>
            <div className="text-center mb-3">
              <div className="text-3xl font-black text-white">7.8<span className="text-lg text-slate-500">/10</span></div>
              <div className="text-xs text-slate-500">Average satisfaction score</div>
            </div>
            {[
              { label: "Very Satisfied", pct: 34 },
              { label: "Satisfied",      pct: 29 },
              { label: "Neutral",        pct: 18 },
              { label: "Dissatisfied",   pct: 12 },
              { label: "Very Unhappy",   pct: 7 },
            ].map(s => (
              <div key={s.label} className="mb-2">
                <div className="flex justify-between text-xs mb-0.5">
                  <span className="text-slate-400">{s.label}</span>
                  <span className="text-slate-400">{s.pct}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">SLA Status Today</h3>
            {[
              { label: "On Time",  count: 9821, color: "text-emerald-400", pct: 83, bar: "bg-emerald-500" },
              { label: "At Risk",  count: 1234, color: "text-amber-400",   pct: 10, bar: "bg-amber-500"   },
              { label: "Breached", count: 823,  color: "text-red-400",     pct: 7,  bar: "bg-red-500"     },
            ].map(s => (
              <div key={s.label} className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400">{s.label}</span>
                  <span className={`text-xs font-mono font-bold ${s.color}`}>{s.count.toLocaleString("en-IN")}</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ duration: 0.8 }}
                    className={`h-full rounded-full ${s.bar}`} />
                </div>
              </div>
            ))}
          </div>

          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: "Bulk Resolve by District",   color: "text-emerald-400 border-emerald-500/30" },
                { label: "Send Public Announcement",   color: "text-cyan-400 border-cyan-500/30"       },
                { label: "Escalate Critical Batch",    color: "text-red-400 border-red-500/30"         },
                { label: "Generate Resolution Report", color: "text-indigo-400 border-indigo-500/30"   },
              ].map(a => (
                <button key={a.label} className={`w-full text-xs font-medium py-2 px-3 rounded-lg border ${a.color} bg-slate-900/40 hover:bg-slate-800/60 transition-all flex items-center justify-between cursor-pointer`}>
                  {a.label} <ArrowRight size={9} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
