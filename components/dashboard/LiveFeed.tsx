"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Smartphone, Globe, Phone, FileText,
  Bot, Building, MapPin, Cpu, X, Camera, Search, Clock,
  ChevronDown, ChevronUp,
} from "lucide-react";
import { liveGrievances, type Grievance, type Severity, type Channel } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const channelIcons: Record<Channel, React.ElementType> = {
  mobile_app: Smartphone, web_portal: Globe, whatsapp: MessageSquare,
  phone: Phone, physical: FileText, twitter: X, instagram: Camera,
  chatbot: Bot, collector: Building,
};

const SEV = {
  critical: { color: "#ef4444", bg: "rgba(239,68,68,0.1)",  dot: "#ef4444" },
  high:     { color: "#f97316", bg: "rgba(249,115,22,0.1)", dot: "#f97316" },
  medium:   { color: "#eab308", bg: "rgba(234,179,8,0.1)",  dot: "#eab308" },
  low:      { color: "#22c55e", bg: "rgba(34,197,94,0.1)",  dot: "#22c55e" },
} as const;

const STATUS: Record<string, { label: string; color: string }> = {
  received:     { label: "Waiting",          color: "rgba(255,255,255,0.3)" },
  ai_processed: { label: "Being Analysed",   color: "#3b82f6"               },
  clustered:    { label: "Grouped",          color: "#818cf8"               },
  assigned:     { label: "Officer Assigned", color: "#60a5fa"               },
  escalated:    { label: "Escalated",        color: "#ef4444"               },
  in_progress:  { label: "Being Fixed",      color: "#f59e0b"               },
  resolved:     { label: "Resolved ✓",       color: "#22c55e"               },
  notified:     { label: "Citizen Informed", color: "#a78bfa"               },
};

const EXTRAS: Grievance[] = [
  {
    id: "GRV-2024-089390", citizenText: "Flood water entering homes in Velachery. No response from Corporation.",
    aiExtracted: "Urban flooding – Velachery, Chennai. Immediate intervention needed.",
    department: "Greater Chennai Corporation",
    location: { district: "Chennai", constituency: "Velachery", ward: "Ward 187" },
    severity: "critical", channel: "mobile_app", clusterId: "CLU-GCC-CHN-0042",
    status: "received", confidence: 96.1, timestamp: "just now", category: "Flooding",
  },
  {
    id: "GRV-2024-089388", citizenText: "No drinking water supply in Coimbatore RS Puram for 2 days.",
    aiExtracted: "Water supply failure – RS Puram, Coimbatore. Duration: 2 days.",
    department: "Water Supply Board",
    location: { district: "Coimbatore", constituency: "RS Puram", ward: "Ward 12" },
    severity: "high", channel: "whatsapp", clusterId: "CLU-WSB-CBE-0006",
    status: "ai_processed", confidence: 93.2, timestamp: "just now", category: "Water Supply",
  },
];

function GrievanceRow({ g, idx }: { g: Grievance; idx: number }) {
  const [open, setOpen] = useState(false);
  const ChannelIcon = channelIcons[g.channel];
  const sev = SEV[g.severity] ?? SEV.medium;
  const sta = STATUS[g.status] ?? STATUS.received;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.03 }}
      onClick={() => setOpen(o => !o)}
      className="cursor-pointer"
    >
      <div className="flex items-center gap-3 py-3 px-2 rounded-xl hover:bg-white/[0.025] transition-colors">
        <div className="w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: sev.bg }}>
          <div className={cn("w-2.5 h-2.5 rounded-full", g.severity === "critical" ? "blink" : "")}
            style={{ background: sev.dot }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-xs md:text-sm font-bold text-white/90 truncate">{g.department}</span>
            {g.severity === "critical" && (
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-500/12 text-red-400 uppercase tracking-wide flex-shrink-0 blink">
                Critical
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-[10px] md:text-[11px] text-white/30 flex-wrap">
            <span className="flex items-center gap-1"><MapPin size={8} />{g.location.district}</span>
            <span className="hidden sm:flex items-center gap-1"><ChannelIcon size={8} />{g.channel.replace("_", " ")}</span>
            <span className="flex items-center gap-1"><Clock size={8} />{g.timestamp}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap hidden sm:inline"
            style={{ color: sta.color, background: `${sta.color}14` }}>
            {sta.label}
          </span>
          {open ? <ChevronUp size={12} className="text-white/20" /> : <ChevronDown size={12} className="text-white/20" />}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-2"
          >
            <div className="mb-3 rounded-xl p-3 md:p-4 space-y-3 bg-[#0f0f17] border border-white/[0.05]">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-widest text-white/25 mb-1">Citizen&apos;s Message</div>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed italic">&ldquo;{g.citizenText}&rdquo;</p>
              </div>
              <div className="rounded-lg p-3 bg-blue-500/[0.06] border border-blue-500/[0.12]">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Cpu size={9} className="text-blue-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">AI Summary</span>
                  <span className="ml-auto text-[10px] font-mono text-blue-400/60">{g.confidence}% conf.</span>
                </div>
                <p className="text-xs md:text-sm text-white/60 leading-relaxed">{g.aiExtracted}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  { l: "Case ID",    v: g.id,           mono: true  },
                  { l: "Department", v: g.department,   mono: false },
                  { l: "Location",   v: `${g.location.constituency}, ${g.location.district}`, mono: false },
                  { l: "Group",      v: g.clusterId,    mono: true  },
                ].map(m => (
                  <div key={m.l}>
                    <div className="text-[9px] font-semibold uppercase tracking-widest text-white/20 mb-1">{m.l}</div>
                    <div className={cn("text-xs text-white/70 truncate", m.mono ? "font-mono" : "font-medium")}>{m.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-px bg-white/[0.04] mx-2" />
    </motion.div>
  );
}

export default function LiveFeed() {
  const [search,    setSearch]    = useState("");
  const [filterSev, setFilterSev] = useState<Severity | "all">("all");
  const [feed,      setFeed]      = useState<Grievance[]>(liveGrievances);
  const [newCount,  setNewCount]  = useState(0);
  const ref = useRef<ReturnType<typeof setInterval>>(null);

  useEffect(() => {
    let i = 0;
    ref.current = setInterval(() => {
      if (i < EXTRAS.length) {
        setFeed(p => [{ ...EXTRAS[i], timestamp: "just now" }, ...p]);
        setNewCount(c => c + 1);
        i++;
      }
    }, 6000);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, []);

  const filtered = feed.filter(g => {
    const q = search.toLowerCase();
    return (q === "" || g.citizenText.toLowerCase().includes(q) || g.location.district.toLowerCase().includes(q))
        && (filterSev === "all" || g.severity === filterSev);
  });

  const stats = [
    { l: "Critical",    n: feed.filter(g => g.severity === "critical").length, c: "#ef4444" },
    { l: "High",        n: feed.filter(g => g.severity === "high").length,      c: "#f97316" },
    { l: "AI Analysed", n: feed.filter(g => g.status !== "received").length,   c: "#3b82f6" },
    { l: "Resolved",    n: feed.filter(g => g.status === "resolved").length,   c: "#22c55e" },
  ];

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 blink inline-block" />
            Live Grievance Feed
          </h2>
          <p className="text-xs text-white/35 mt-0.5 hidden sm:block">{feed.length} active · AI processing in real time</p>
        </div>
        {newCount > 0 && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="text-xs font-bold px-2.5 py-1.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            +{newCount} new
          </motion.div>
        )}
      </div>

      {/* Stat pills */}
      <div className="grid grid-cols-4 gap-2 flex-shrink-0">
        {stats.map(s => (
          <div key={s.l} className="card p-2.5 md:p-3.5 text-center">
            <div className="text-lg md:text-2xl font-black" style={{ color: s.c, fontFamily: "'JetBrains Mono', monospace" }}>{s.n}</div>
            <div className="text-[10px] md:text-[11px] font-semibold text-white/35 mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-shrink-0">
        <div className="flex-1 relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
          <input
            type="text" placeholder="Search grievances, districts..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2.5 text-xs md:text-sm rounded-xl bg-[#0f0f17] border border-white/[0.07] text-white/80 placeholder:text-white/20 focus:outline-none focus:border-blue-500/40 transition-colors"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {(["all","critical","high","medium","low"] as const).map(s => (
            <button key={s} onClick={() => setFilterSev(s)}
              className={cn(
                "text-[11px] font-semibold px-2.5 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap",
                filterSev === s ? "bg-blue-500 text-white" : "bg-[#0f0f17] text-white/35 border border-white/[0.06] hover:text-white/60"
              )}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Feed list */}
      <div className="flex-1 overflow-y-auto card px-2 py-1">
        <AnimatePresence>
          {filtered.map((g, i) => <GrievanceRow key={g.id} g={g} idx={i} />)}
        </AnimatePresence>
      </div>
    </div>
  );
}
