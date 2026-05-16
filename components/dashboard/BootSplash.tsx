"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Shield, Cpu, Wifi, Database } from "lucide-react";

const checks = [
  { label: "Connecting to AI Engine", icon: Cpu, delay: 0 },
  { label: "Loading grievance database", icon: Database, delay: 0.6 },
  { label: "Establishing secure session", icon: Shield, delay: 1.2 },
  { label: "Syncing live data streams", icon: Wifi, delay: 1.8 },
];

export default function BootSplash({ onDone }: { onDone: () => void }) {
  const [checksDone, setChecksDone] = useState<number[]>([]);

  useEffect(() => {
    checks.forEach((c, i) => {
      setTimeout(() => {
        setChecksDone(prev => [...prev, i]);
      }, c.delay * 1000 + 400);
    });
    setTimeout(onDone, 2800);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 bg-[#030810] z-[999] flex items-center justify-center grid-bg"
    >
      {/* Ambient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="text-center z-10 max-w-sm px-8">
        {/* Emblem */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 border border-cyan-500/30 flex items-center justify-center pulse-glow"
        >
          <span className="text-3xl font-black gradient-text">TN</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-xs uppercase tracking-[0.35em] text-slate-500 mb-2">Government of Tamil Nadu</div>
          <h1 className="text-xl font-black text-white leading-tight mb-1">
            Unified Grievance Intelligence
          </h1>
          <div className="text-base font-semibold text-slate-400 mb-6">& Governance Platform</div>
        </motion.div>

        {/* Boot checks */}
        <div className="space-y-2 text-left mb-6">
          {checks.map((c, i) => {
            const Icon = c.icon;
            const done = checksDone.includes(i);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: c.delay }}
                className="flex items-center gap-2.5 text-sm"
              >
                <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${done ? "bg-cyan-500/20 border border-cyan-500/40" : "bg-slate-800 border border-slate-700"}`}>
                  {done
                    ? <span className="text-xs text-cyan-400 leading-none">✓</span>
                    : <div className="w-1.5 h-1.5 bg-slate-600 rounded-full" />
                  }
                </div>
                <Icon size={11} className={done ? "text-cyan-400" : "text-slate-600"} />
                <span className={done ? "text-slate-300" : "text-slate-600"}>{c.label}</span>
                {done && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="ml-auto text-xs text-cyan-500 font-mono"
                  >
                    OK
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-800 rounded-full h-0.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500"
          />
        </div>
        <div className="text-xs text-slate-600 mt-2 font-mono">INITIALIZING SECURE SESSION...</div>
      </div>
    </motion.div>
  );
}
