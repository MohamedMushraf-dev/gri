"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Radio, Brain, Map, Building2, BarChart3,
  Users, AlertTriangle, CheckCircle, Heart, Globe, FileText, Settings, X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewType =
  | "overview" | "live" | "ai_insights" | "heatmap" | "departments"
  | "district" | "constituency" | "escalations" | "resolution"
  | "sentiment" | "social" | "reports" | "settings";

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (v: ViewType) => void;
  isOpen: boolean;         // mobile drawer open
  onClose: () => void;
}

const sections = [
  {
    label: "Overview",
    items: [
      { id: "overview"    as ViewType, label: "Dashboard",         icon: LayoutDashboard },
      { id: "live"        as ViewType, label: "Live Grievances",   icon: Radio,         badge: "847", critical: true },
      { id: "ai_insights" as ViewType, label: "AI Insights",       icon: Brain,         badge: "4" },
    ],
  },
  {
    label: "Analytics",
    items: [
      { id: "heatmap"      as ViewType, label: "Heatmap",           icon: Map },
      { id: "departments"  as ViewType, label: "Departments",       icon: Building2 },
      { id: "district"     as ViewType, label: "District Analysis", icon: BarChart3 },
      { id: "constituency" as ViewType, label: "Constituency",      icon: Users },
    ],
  },
  {
    label: "Management",
    items: [
      { id: "escalations" as ViewType, label: "Escalations",       icon: AlertTriangle, badge: "78", critical: true },
      { id: "resolution"  as ViewType, label: "Resolution",        icon: CheckCircle },
      { id: "sentiment"   as ViewType, label: "Sentiment",         icon: Heart },
      { id: "social"      as ViewType, label: "Social Monitor",    icon: Globe, badge: "3" },
    ],
  },
  {
    label: "System",
    items: [
      { id: "reports"  as ViewType, label: "Reports",  icon: FileText },
      { id: "settings" as ViewType, label: "Settings", icon: Settings },
    ],
  },
];

function NavContent({
  activeView,
  onViewChange,
  iconOnly,
  onClose,
}: {
  activeView: ViewType;
  onViewChange: (v: ViewType) => void;
  iconOnly: boolean;
  onClose?: () => void;
}) {
  return (
    <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
      {sections.map(section => (
        <div key={section.label}>
          {!iconOnly && (
            <div className="px-3 pb-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
                {section.label}
              </span>
            </div>
          )}
          {iconOnly && <div className="h-px bg-white/[0.05] mx-2 mb-2" />}
          <div className="space-y-0.5">
            {section.items.map(item => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => { onViewChange(item.id); onClose?.(); }}
                  whileTap={{ scale: 0.97 }}
                  title={iconOnly ? item.label : undefined}
                  className={cn(
                    "relative w-full flex items-center gap-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer text-left group",
                    iconOnly ? "px-0 justify-center" : "px-3",
                    isActive
                      ? "bg-blue-500/10 text-blue-400"
                      : "text-white/40 hover:text-white/75 hover:bg-white/[0.04]"
                  )}
                >
                  {isActive && !iconOnly && (
                    <motion.div
                      layoutId="sidebar-accent"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-blue-500"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.3 }}
                    />
                  )}

                  <div className="relative flex-shrink-0">
                    <Icon size={16} />
                    {/* Dot badge in icon-only mode */}
                    {iconOnly && item.badge && (
                      <span className={cn(
                        "absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full",
                        item.critical ? "bg-red-500" : "bg-blue-500"
                      )} />
                    )}
                  </div>

                  {!iconOnly && (
                    <>
                      <span className="text-[13px] font-semibold flex-1 truncate">{item.label}</span>
                      {item.badge && (
                        <span className={cn(
                          "text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 leading-none",
                          item.critical ? "bg-red-500/15 text-red-400" : "bg-blue-500/15 text-blue-400"
                        )}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export default function Sidebar({ activeView, onViewChange, isOpen, onClose }: SidebarProps) {
  const sidebarBase = "h-full flex flex-col bg-[#0f0f17] border-r border-white/[0.06] z-50 transition-transform duration-300 ease-in-out";

  return (
    <>
      {/* ── Mobile backdrop ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* ── Mobile drawer (< lg) ── */}
      <div
        className={cn(
          sidebarBase,
          "fixed top-0 left-0 bottom-0 w-72 lg:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center pulse-glow">
              <span className="text-[10px] font-black text-blue-400">TN</span>
            </div>
            <span className="text-sm font-bold text-white/90">TN-UGIP</span>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center cursor-pointer hover:bg-white/[0.08] transition-colors">
            <X size={13} className="text-white/50" />
          </button>
        </div>
        <NavContent activeView={activeView} onViewChange={onViewChange} iconOnly={false} onClose={onClose} />
        <div className="px-4 py-3 border-t border-white/[0.05] flex-shrink-0">
          <div className="text-[11px] font-semibold text-white/20">TN-UGIP v2.4.1</div>
          <div className="text-[10px] text-white/12 mt-0.5">© 2024 Govt. of Tamil Nadu</div>
        </div>
      </div>

      {/* ── Tablet icon sidebar (md → lg) ── */}
      <aside className={cn(
        sidebarBase,
        "hidden md:flex lg:hidden w-16 relative flex-shrink-0 flex-col"
      )}>
        <NavContent activeView={activeView} onViewChange={onViewChange} iconOnly={true} />
      </aside>

      {/* ── Desktop full sidebar (lg+) ── */}
      <aside className={cn(
        sidebarBase,
        "hidden lg:flex w-60 relative flex-shrink-0 flex-col"
      )}>
        <NavContent activeView={activeView} onViewChange={onViewChange} iconOnly={false} />
        <div className="px-4 py-3 border-t border-white/[0.05] flex-shrink-0">
          <div className="text-[11px] font-semibold text-white/20">TN-UGIP v2.4.1</div>
          <div className="text-[10px] text-white/12 mt-0.5">© 2024 Govt. of Tamil Nadu</div>
        </div>
      </aside>
    </>
  );
}
