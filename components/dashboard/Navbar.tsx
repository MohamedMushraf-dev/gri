"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, ChevronDown, User, Settings, LogOut, RefreshCw, AlertTriangle, CheckCircle, Menu } from "lucide-react";
import { kpiData } from "@/lib/mockData";

interface NavbarProps {
  onMenuToggle: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const [count, setCount] = useState(kpiData.totalToday);
  const [tick,  setTick]  = useState(0);
  const [time,  setTime]  = useState("");
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 3));
      setTick(t => t + 1);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  const notifications = [
    { id: 1, type: "critical", msg: "Salem Water Crisis — 1,542 citizens affected",         time: "2 min ago" },
    { id: 2, type: "alert",    msg: "#SalemWaterCrisis — 8,400 social media mentions",       time: "5 min ago" },
    { id: 3, type: "info",     msg: "2,104 Chennai citizens informed — grievances closed",    time: "12 min ago" },
    { id: 4, type: "warning",  msg: "26 road repair cases overdue in Coimbatore",            time: "18 min ago" },
  ];

  const dotColor: Record<string, string> = {
    critical: "bg-red-500", alert: "bg-orange-500", warning: "bg-amber-500", info: "bg-blue-500",
  };

  return (
    <nav className="h-14 flex items-center justify-between gap-3 px-4 md:px-5 z-50 relative flex-shrink-0 bg-[#0f0f17] border-b border-white/[0.06]">

      {/* LEFT — Hamburger + Branding */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Hamburger: shown on mobile + tablet */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden w-8 h-8 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.08] transition-all cursor-pointer"
          aria-label="Toggle menu"
        >
          <Menu size={15} className="text-white/60" />
        </button>

        {/* Logo on desktop only (sidebar shows it on mobile) */}
        <div className="hidden lg:flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center pulse-glow">
            <span className="text-[10px] font-black text-blue-400">TN</span>
          </div>
          <div className="min-w-0 hidden xl:block">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25 leading-none">
              Govt. of Tamil Nadu
            </div>
            <div className="text-[12px] font-bold text-white/90 leading-tight">TN-UGIP</div>
          </div>
        </div>

        {/* Platform name on mobile */}
        <span className="lg:hidden text-sm font-bold text-white/80">TN-UGIP</span>
      </div>

      {/* CENTER — Live metrics bar */}
      <div className="flex items-center gap-2 md:gap-4 flex-1 justify-center min-w-0">
        <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.07]">
          <span className="flex items-center gap-1 md:gap-1.5 text-[10px] md:text-[11px] font-semibold text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 blink" />
            <span className="hidden sm:inline">LIVE</span>
          </span>
          <div className="w-px h-3 bg-white/[0.1] hidden sm:block" />
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] font-semibold text-white/35 uppercase tracking-wide hidden md:inline">Today</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={tick}
                initial={{ y: -5, opacity: 0 }}
                animate={{ y: 0,  opacity: 1 }}
                exit={  { y:  5, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="text-sm md:text-base font-black text-white tabular-nums"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {count.toLocaleString("en-IN")}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="w-px h-3 bg-white/[0.1] hidden lg:block" />
          <span className="text-[11px] font-mono text-white/30 hidden lg:inline">{time}</span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20">
          <AlertTriangle size={10} className="text-red-400" />
          <span className="text-[11px] font-bold text-red-400">78 Critical</span>
        </div>

        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
          <CheckCircle size={10} className="text-green-400" />
          <span className="text-[11px] font-bold text-green-400">78.4% Resolved</span>
        </div>
      </div>

      {/* RIGHT — Actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">

        {/* Bell */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}
            className="relative w-8 h-8 md:w-9 md:h-9 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.07] hover:border-white/[0.13] hover:bg-white/[0.07] transition-all cursor-pointer"
          >
            <Bell size={14} className="text-white/50" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold flex items-center justify-center text-white leading-none">4</span>
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={  { opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-10 w-72 md:w-80 z-50 bg-[#13131c] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/60"
              >
                <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                  <span className="text-sm font-bold text-white">Alerts</span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-red-500/10 text-red-400">4 new</span>
                </div>
                {notifications.map(n => (
                  <div key={n.id} className="px-4 py-3 border-b border-white/[0.04] hover:bg-white/[0.03] cursor-pointer transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${dotColor[n.type]}`} />
                      <div>
                        <p className="text-sm text-white/75 leading-relaxed">{n.msg}</p>
                        <p className="text-[11px] text-white/25 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(o => !o); setNotifOpen(false); }}
            className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-white/[0.13] hover:bg-white/[0.07] transition-all cursor-pointer"
          >
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <User size={11} className="text-white" />
            </div>
            <span className="hidden md:block text-xs md:text-sm font-semibold text-white/75">Secy. IT</span>
            <ChevronDown size={10} className="text-white/30 hidden md:block" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={  { opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-10 w-48 z-50 bg-[#13131c] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/60"
              >
                <div className="px-4 py-3 border-b border-white/[0.06]">
                  <div className="text-sm font-bold text-white">Secretary, IT Dept</div>
                  <div className="text-xs text-white/35 mt-0.5">Govt. of Tamil Nadu</div>
                </div>
                {[
                  { icon: User,      label: "My Profile" },
                  { icon: Settings,  label: "Settings" },
                  { icon: RefreshCw, label: "Refresh Data" },
                  { icon: LogOut,    label: "Sign Out" },
                ].map(item => (
                  <button key={item.label} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-white/45 hover:text-white/80 hover:bg-white/[0.04] transition-colors cursor-pointer text-left">
                    <item.icon size={13} />
                    {item.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
