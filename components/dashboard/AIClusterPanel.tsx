"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, Layers, TrendingUp, TrendingDown, Minus,
  ChevronDown, ChevronUp, ArrowRight, Users, MapPin,
  Zap, GitMerge, AlertOctagon, Clock, CheckCircle
} from "lucide-react";
import { aiClusters, type Cluster, type Severity } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/utils";

const rawComplaints = [
  "Anna Nagar 3rd Cross – no water since Monday",
  "New Colony water pipe burst, no supply",
  "Zone 3 main supply not working",
  "Ward 14 water tanker not coming",
  "My children going to school without bathing",
  "Hospital area water stopped, patients suffering",
  "Grocery shop can't open due to no water",
  "Water board office not picking up calls",
  "Please send tanker urgently to 4th Street",
  "Same problem in our area also – Ward 12",
  "14 families in our building no water",
  "Government quarters Zone 3 – 72 hours no supply",
];

function ClusterVisualizer({ cluster }: { cluster: Cluster }) {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "Raw Complaints", desc: "Unstructured citizen messages" },
    { label: "NLP Processing", desc: "Entity extraction & classification" },
    { label: "Similarity Matching", desc: `${cluster.similarityScore}% semantic similarity` },
    { label: "Cluster Formed", desc: `${cluster.totalGrievances.toLocaleString()} grievances unified` },
  ];

  return (
    <div className="space-y-3">
      {/* Pipeline steps */}
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => setStep(i)}
            className="flex-1 cursor-pointer"
          >
            <div className={cn(
              "text-center py-2 px-1 transition-all border-b-2",
              step === i ? "border-cyan-500 text-cyan-400" : "border-transparent text-slate-600 hover:text-slate-400"
            )}>
              <div className="text-xs font-semibold">{s.label}</div>
              <div className="text-xs opacity-60 hidden md:block">{s.desc}</div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="raw"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto"
          >
            {rawComplaints.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="bg-slate-900/60 border border-slate-700/50 rounded-lg p-2 text-xs text-slate-400"
              >
                {c}
              </motion.div>
            ))}
          </motion.div>
        )}
        {step === 1 && (
          <motion.div
            key="nlp"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-1.5"
          >
            {[
              { entity: "Issue Type", value: "Water Supply Failure", type: "classification" },
              { entity: "Location", value: "Salem Zone 3, Ward 14", type: "geo" },
              { entity: "Duration", value: "72+ hours", type: "temporal" },
              { entity: "Severity", value: "Critical", type: "severity" },
              { entity: "Affected", value: "Households, Hospital, Shops", type: "impact" },
              { entity: "Department", value: "Water Supply Board", type: "routing" },
              { entity: "Keywords", value: "water, neerum, no supply", type: "nlp" },
              { entity: "Sentiment", value: "Frustrated, Urgent", type: "sentiment" },
              { entity: "Language", value: "Tamil + English", type: "language" },
            ].map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-2"
              >
                <div className="text-xs text-cyan-500/60 uppercase tracking-wider">{e.entity}</div>
                <div className="text-sm text-cyan-300 mt-0.5 font-medium">{e.value}</div>
                <div className="text-xs text-slate-600 mt-0.5">[{e.type}</div>
              </motion.div>
            ))}
          </motion.div>
        )}
        {step === 2 && (
          <motion.div
            key="similarity"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-2"
          >
            <div className="text-sm text-slate-400 mb-2">Semantic similarity vectors – complaint grouping</div>
            {[
              { pair: "Anna Nagar + New Colony complaints", score: 96.8, status: "merged" },
              { pair: "Ward 12 + Ward 14 water issues", score: 94.2, status: "merged" },
              { pair: "Hospital area + Zone 3 supply", score: 91.7, status: "merged" },
              { pair: "Tanker request complaints (12 similar)", score: 89.3, status: "merged" },
              { pair: "Social media posts with #WaterSalem", score: 78.4, status: "related" },
              { pair: "Road damage complaint – Salem West", score: 12.1, status: "rejected" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="flex-1 text-sm text-slate-400 truncate">{s.pair}</div>
                <div className="w-32 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.score}%` }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className={cn("h-full rounded-full", s.status === "merged" ? "bg-cyan-500" : s.status === "related" ? "bg-yellow-500" : "bg-red-500/50")}
                  />
                </div>
                <div className="text-xs font-mono w-10 text-right text-slate-400">{s.score}%</div>
                <div className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full w-16 text-center",
                  s.status === "merged" ? "bg-cyan-500/20 text-cyan-400" :
                  s.status === "related" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/10 text-red-400"
                )}>{s.status}</div>
              </motion.div>
            ))}
          </motion.div>
        )}
        {step === 3 && (
          <motion.div
            key="cluster"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 rounded-xl p-4"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                <GitMerge size={18} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">{cluster.title}</div>
                <div className="text-sm text-slate-400">{cluster.id}</div>
              </div>
              <div className="ml-auto text-xs bg-red-500/20 text-red-400 border border-red-500/30 px-2 py-1 rounded-lg font-medium blink">
                CRITICAL
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Total Grievances", value: cluster.totalGrievances.toLocaleString("en-IN"), icon: Layers, color: "text-cyan-400" },
                { label: "Affected Streets", value: `${cluster.affectedStreets} streets`, icon: MapPin, color: "text-orange-400" },
                { label: "Affected Population", value: cluster.affectedPopulation.toLocaleString("en-IN"), icon: Users, color: "text-purple-400" },
                { label: "Similarity Score", value: `${cluster.similarityScore}%`, icon: Brain, color: "text-indigo-400" },
              ].map(stat => (
                <div key={stat.label} className="bg-slate-900/50 rounded-lg p-2.5">
                  <stat.icon size={13} className={`${stat.color} mb-1`} />
                  <div className={`text-base font-black font-mono ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center gap-2">
              <CheckCircle size={14} className="text-emerald-400 flex-shrink-0" />
              <p className="text-sm text-emerald-300">
                <strong>{cluster.totalGrievances.toLocaleString()} grievances</strong> unified into 1 cluster. Single resolution will notify all citizens automatically.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ClusterCard({ cluster, isSelected, onSelect }: { cluster: Cluster; isSelected: boolean; onSelect: () => void }) {
  const sev = cluster.severity;
  const sevColors: Record<Severity, string> = {
    critical: "border-red-500/30 bg-red-500/5",
    high: "border-orange-500/30 bg-orange-500/5",
    medium: "border-yellow-500/30 bg-yellow-500/5",
    low: "border-green-500/30 bg-green-500/5",
  };
  const sevText: Record<Severity, string> = {
    critical: "text-red-400 bg-red-500/10",
    high: "text-orange-400 bg-orange-500/10",
    medium: "text-yellow-400 bg-yellow-500/10",
    low: "text-green-400 bg-green-500/10",
  };

  return (
    <motion.div
      layout
      onClick={onSelect}
      className={cn(
        "glass border rounded-xl p-3 cursor-pointer transition-all",
        isSelected ? "border-cyan-500/40 bg-cyan-500/5 glow-cyan" : sevColors[sev],
        "glass-hover"
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="text-base font-semibold text-white leading-snug">{cluster.title}</div>
          <div className="text-xs text-slate-500 mt-0.5 font-mono">{cluster.id}</div>
        </div>
        <div className={`text-xs font-bold px-2 py-0.5 rounded-full ml-2 flex-shrink-0 ${sevText[sev]}`}>
          {sev.toUpperCase()}
        </div>
      </div>

      <div className="flex items-center gap-3 mb-2">
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <Layers size={9} />
          <span className="font-mono font-bold text-white">{cluster.totalGrievances.toLocaleString("en-IN")}</span> grievances
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <MapPin size={9} />
          {cluster.affectedStreets > 0 ? `${cluster.affectedStreets} streets` : cluster.district}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs">
          {cluster.trend === "increasing" ? <TrendingUp size={10} className="text-red-400" /> :
           cluster.trend === "decreasing" ? <TrendingDown size={10} className="text-green-400" /> :
           <Minus size={10} className="text-yellow-400" />}
          <span className={cluster.trend === "increasing" ? "text-red-400" : cluster.trend === "decreasing" ? "text-green-400" : "text-yellow-400"}>
            {cluster.trend}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs">
          <Users size={9} className="text-slate-500" />
          <span className="text-slate-400">{formatNumber(cluster.affectedPopulation)} affected</span>
        </div>
        <div className={cn(
          "text-xs px-2 py-0.5 rounded-full",
          cluster.status === "active" ? "bg-red-500/20 text-red-400" :
          cluster.status === "in_progress" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"
        )}>
          {cluster.status.replace("_", " ")}
        </div>
      </div>
    </motion.div>
  );
}

export default function AIClusterPanel() {
  const [selectedCluster, setSelectedCluster] = useState<Cluster>(aiClusters[0]);

  return (
    <div className="flex flex-col h-full gap-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between flex-shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Brain size={16} className="text-cyan-400" />
            AI Clustering & Deduplication Engine
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Raw grievances → NLP Processing → Cluster Formation → Mass Resolution
          </p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1.5">
            <Zap size={10} className="text-cyan-400 blink" />
            <span className="text-slate-400">Processing <span className="text-cyan-400 font-mono">847</span>/hr</span>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-lg text-xs font-medium">
            {aiClusters.reduce((a, c) => a + c.totalGrievances, 0).toLocaleString("en-IN")} deduped
          </div>
        </div>
      </div>

      {/* Dedup Stats */}
      <div className="grid grid-cols-4 gap-2 flex-shrink-0">
        {[
          { label: "Active Clusters", value: aiClusters.length, color: "text-cyan-400" },
          { label: "Grievances Merged", value: "5,375", color: "text-indigo-400" },
          { label: "Duplication Removed", value: "68.4%", color: "text-emerald-400" },
          { label: "Avg Cluster Size", value: "896", color: "text-amber-400" },
        ].map(s => (
          <div key={s.label} className="glass border border-slate-800/60 rounded-lg px-3 py-2 text-center">
            <div className={`text-lg font-black font-mono ${s.color}`}>{s.value}</div>
            <div className="text-xs text-slate-500">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="panel-split">
        {/* Cluster List */}
        <div className="panel-sidebar space-y-2">
          <div className="text-xs text-slate-600 uppercase tracking-wider px-1 mb-2">Active Clusters ({aiClusters.length})</div>
          {aiClusters.map(cluster => (
            <ClusterCard
              key={cluster.id}
              cluster={cluster}
              isSelected={selectedCluster.id === cluster.id}
              onSelect={() => setSelectedCluster(cluster)}
            />
          ))}
        </div>

        {/* Cluster Detail */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCluster.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass border border-cyan-500/15 rounded-xl p-4 space-y-4"
            >
              {/* Cluster Header */}
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <GitMerge size={20} className="text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-white">{selectedCluster.title}</h3>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-xs font-mono text-slate-500">{selectedCluster.id}</span>
                    <span className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={8} />{selectedCluster.district}</span>
                    <span className="text-xs text-slate-500 flex items-center gap-1"><Clock size={8} />Since {selectedCluster.created}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black font-mono text-white">{selectedCluster.totalGrievances.toLocaleString("en-IN")}</div>
                  <div className="text-xs text-slate-500">Total Grievances</div>
                </div>
              </div>

              {/* Pipeline visualizer */}
              <ClusterVisualizer cluster={selectedCluster} />

              {/* Impact metrics */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Affected Streets", value: selectedCluster.affectedStreets > 0 ? selectedCluster.affectedStreets : "–", unit: selectedCluster.affectedStreets > 0 ? "streets" : "" },
                  { label: "Affected Population", value: selectedCluster.affectedPopulation.toLocaleString("en-IN"), unit: "people" },
                  { label: "Constituencies", value: selectedCluster.constituencyCount, unit: "areas" },
                ].map(m => (
                  <div key={m.label} className="bg-slate-900/60 rounded-lg p-2.5 text-center">
                    <div className="text-base font-black font-mono text-white">{m.value}</div>
                    <div className="text-xs text-slate-500">{m.unit && <span className="text-slate-600 mr-1">{m.unit}</span>}{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Resolution action */}
              <div className="bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <div className="text-base font-semibold text-white mb-1">Mass Resolution Available</div>
                  <div className="text-sm text-slate-400">
                    Resolve this cluster → auto-notify all <span className="text-cyan-400 font-mono">{selectedCluster.totalGrievances.toLocaleString("en-IN")}</span> affected citizens
                  </div>
                </div>
                <button className="bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-400 text-sm font-semibold px-4 py-2 rounded-lg transition-all flex items-center gap-2 cursor-pointer">
                  Resolve Cluster <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
