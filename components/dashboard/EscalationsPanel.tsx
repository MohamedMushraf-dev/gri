"use client";
import { motion } from "framer-motion";
import { AlertTriangle, Clock, MapPin, Phone, ChevronRight } from "lucide-react";

const escalations = [
  { id: "ESC-001", title: "Salem Zone 3 Water Crisis",           dept: "Water Supply Board",    district: "Salem",      slaBreached: true,  hours: 78, severity: "critical", action: "IAS officer notified",     assignee: "CE Water Board",      citizenCount: 1542 },
  { id: "ESC-002", title: "Erode Textile Zone Blackout",         dept: "TNEB",                  district: "Erode",      slaBreached: true,  hours: 20, severity: "critical", action: "TNEB CMD alerted",         assignee: "SE TNEB Erode",       citizenCount: 892  },
  { id: "ESC-003", title: "Coimbatore RS Puram Road Risk",       dept: "PWD",                   district: "Coimbatore", slaBreached: false, hours: 18, severity: "high",     action: "PWD team dispatched",     assignee: "EE PWD Coimbatore",   citizenCount: 234  },
  { id: "ESC-004", title: "Madurai Dengue Risk – Garbage",       dept: "Municipal Corporation", district: "Madurai",    slaBreached: false, hours: 14, severity: "high",     action: "Health dept notified",    assignee: "Commissioner MCC",    citizenCount: 1120 },
  { id: "ESC-005", title: "Chennai T.Nagar Sewage Overflow",     dept: "GCC",                   district: "Chennai",    slaBreached: true,  hours: 56, severity: "high",     action: "Emergency crew deployed", assignee: "SE Drainage GCC",     citizenCount: 678  },
  { id: "ESC-006", title: "Trichy GH Patient Complaint",         dept: "Health Department",     district: "Trichy",     slaBreached: false, hours: 8,  severity: "medium",   action: "Hospital admin notified", assignee: "MS Trichy GH",        citizenCount: 45   },
];

export default function EscalationsPanel() {
  const breached = escalations.filter(e => e.slaBreached).length;
  const atRisk   = escalations.filter(e => !e.slaBreached && e.severity !== "medium").length;

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-start md:items-center justify-between gap-3 flex-shrink-0">
        <div>
          <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-400 blink" />
            Escalation Management
          </h2>
          <p className="text-xs md:text-sm text-slate-400 mt-1 hidden sm:block">Issues not resolved within the required time limit</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-center bg-red-500/15 border border-red-500/30 rounded-xl px-3 py-2">
            <div className="text-xl md:text-2xl font-black text-red-400">{breached}</div>
            <div className="text-[10px] text-red-400/70 font-semibold uppercase tracking-wider">Time Limit Crossed</div>
          </div>
          <div className="text-center bg-orange-500/15 border border-orange-500/30 rounded-xl px-3 py-2">
            <div className="text-xl md:text-2xl font-black text-orange-400">{atRisk}</div>
            <div className="text-[10px] text-orange-400/70 font-semibold uppercase tracking-wider">At Risk</div>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {escalations.map((e, i) => (
          <motion.div key={e.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`glass rounded-xl overflow-hidden ${
              e.severity === "critical" ? "border-2 border-red-500/40" :
              e.severity === "high"     ? "border-2 border-orange-500/30" :
              "border border-yellow-500/20"
            }`}
          >
            {e.slaBreached && (
              <div className="bg-red-500/15 border-b border-red-500/25 px-3 md:px-4 py-2 flex flex-wrap items-center gap-2">
                <span className="w-2 h-2 bg-red-400 rounded-full blink flex-shrink-0" />
                <span className="text-xs md:text-sm font-bold text-red-400 uppercase tracking-wide">
                  ⚠ Time Limit Crossed — Immediate Action Required
                </span>
                <span className="ml-auto text-xs md:text-sm font-black text-red-300">{e.hours}h overdue</span>
              </div>
            )}

            <div className="p-3 md:p-4">
              <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-[10px] md:text-xs font-bold px-2.5 py-1 rounded-full border ${
                      e.severity === "critical" ? "text-red-300 bg-red-500/15 border-red-500/40" :
                      e.severity === "high"     ? "text-orange-300 bg-orange-500/15 border-orange-500/30" :
                      "text-yellow-300 bg-yellow-500/15 border-yellow-500/30"
                    }`}>
                      {e.severity === "critical" ? "🔴 CRITICAL" : e.severity === "high" ? "🟠 HIGH" : "🟡 MEDIUM"}
                    </span>
                    {!e.slaBreached && (
                      <span className="text-[10px] md:text-xs text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Clock size={9} />{e.hours}h pending
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm md:text-base font-bold text-white mb-2">{e.title}</h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><MapPin size={10} className="text-slate-500" />{e.district}</span>
                    <span>{e.dept}</span>
                    <span className="text-white font-semibold">{e.citizenCount.toLocaleString("en-IN")} citizens affected</span>
                  </div>
                </div>

                <div className="text-left sm:text-right flex-shrink-0">
                  <div className="text-[10px] text-slate-500 mb-0.5 uppercase tracking-wider">Assigned to</div>
                  <div className="text-xs md:text-sm font-semibold text-white">{e.assignee}</div>
                  <div className="text-[11px] text-cyan-400 mt-0.5">{e.action}</div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 mt-3">
                <button className="flex-1 text-xs md:text-sm font-bold py-2.5 md:py-3 px-3 md:px-4 bg-cyan-500 hover:bg-cyan-400 text-[#050b1a] rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/20 min-h-[44px]">
                  <Phone size={13} />
                  Call Officer Now
                </button>
                <button className="flex-1 text-xs md:text-sm font-semibold py-2.5 md:py-3 px-3 md:px-4 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[44px]">
                  View Details
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
