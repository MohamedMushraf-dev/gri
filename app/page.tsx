"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BootSplash from "@/components/dashboard/BootSplash";
import Navbar from "@/components/dashboard/Navbar";
import Sidebar, { type ViewType } from "@/components/dashboard/Sidebar";
import OverviewPanel from "@/components/dashboard/OverviewPanel";
import LiveFeed from "@/components/dashboard/LiveFeed";
import AIClusterPanel from "@/components/dashboard/AIClusterPanel";
import HeatmapPanel from "@/components/dashboard/HeatmapPanel";
import DepartmentPanel from "@/components/dashboard/DepartmentPanel";
import DistrictPanel from "@/components/dashboard/DistrictPanel";
import ConstituencyPanel from "@/components/dashboard/ConstituencyPanel";
import EscalationsPanel from "@/components/dashboard/EscalationsPanel";
import ResolutionPanel from "@/components/dashboard/ResolutionPanel";
import SentimentPanel from "@/components/dashboard/SentimentPanel";
import SocialPanel from "@/components/dashboard/SocialPanel";
import AIInsightsPanel from "@/components/dashboard/AIInsightsPanel";

function PlaceholderPanel({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="text-4xl font-black gradient-text mb-3">{title}</div>
        <div className="text-sm text-white/35">{description}</div>
      </div>
    </div>
  );
}

const viewLabels: Record<ViewType, { title: string; subtitle: string }> = {
  overview:     { title: "Dashboard",           subtitle: "Real-time governance intelligence summary" },
  live:         { title: "Live Grievances",     subtitle: "Real-time feed from all channels" },
  ai_insights:  { title: "AI Insights",         subtitle: "Predictive analytics & recommendations" },
  heatmap:      { title: "Heatmap",             subtitle: "District-wise grievance density" },
  departments:  { title: "Departments",         subtitle: "Performance metrics by department" },
  district:     { title: "District Analysis",   subtitle: "Comparative district-level analysis" },
  constituency: { title: "Constituency View",   subtitle: "MLA / Collector constituency dashboard" },
  escalations:  { title: "Escalations",         subtitle: "Critical issues requiring immediate action" },
  resolution:   { title: "Resolution Status",   subtitle: "8-stage pipeline & citizen notifications" },
  sentiment:    { title: "Citizen Sentiment",   subtitle: "AI sentiment analysis from all channels" },
  social:       { title: "Social Monitor",      subtitle: "Twitter/X, Instagram, WhatsApp monitoring" },
  reports:      { title: "Reports",             subtitle: "Downloadable governance reports" },
  settings:     { title: "Settings",            subtitle: "System configuration & preferences" },
};

export default function Dashboard() {
  const [booted,      setBooted]      = useState(false);
  const [activeView,  setActiveView]  = useState<ViewType>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleBooted      = useCallback(() => setBooted(true), []);
  const handleMenuToggle  = useCallback(() => setSidebarOpen(o => !o), []);
  const handleSidebarClose = useCallback(() => setSidebarOpen(false), []);
  const handleViewChange  = useCallback((v: ViewType) => {
    setActiveView(v);
    setSidebarOpen(false); // close drawer on mobile after navigation
  }, []);

  const renderPanel = () => {
    switch (activeView) {
      case "overview":     return <OverviewPanel />;
      case "live":         return <LiveFeed />;
      case "ai_insights":  return <AIInsightsPanel />;
      case "heatmap":      return <HeatmapPanel />;
      case "departments":  return <DepartmentPanel />;
      case "district":     return <DistrictPanel />;
      case "constituency": return <ConstituencyPanel />;
      case "escalations":  return <EscalationsPanel />;
      case "resolution":   return <ResolutionPanel />;
      case "sentiment":    return <SentimentPanel />;
      case "social":       return <SocialPanel />;
      case "reports":      return <PlaceholderPanel title="Reports"  description="Download PDF, Excel, and Power BI governance reports." />;
      case "settings":     return <PlaceholderPanel title="Settings" description="Platform configuration, user roles, AI model settings, and integrations." />;
      default:             return <OverviewPanel />;
    }
  };

  return (
    <>
      <AnimatePresence>{!booted && <BootSplash onDone={handleBooted} />}</AnimatePresence>

      <div className="h-screen flex flex-col bg-[#0c0c12] grid-bg overflow-hidden">

        {/* Ambient glows */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[400px] rounded-full blur-[140px] opacity-15"
               style={{ background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full blur-[120px] opacity-10"
               style={{ background: "radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)" }} />
        </div>

        <Navbar onMenuToggle={handleMenuToggle} />

        <div className="flex flex-1 overflow-hidden relative z-10">
          <Sidebar
            activeView={activeView}
            onViewChange={handleViewChange}
            isOpen={sidebarOpen}
            onClose={handleSidebarClose}
          />

          <main className="flex-1 overflow-hidden flex flex-col min-w-0">
            {/* Breadcrumb */}
            <div className="h-9 md:h-10 flex items-center px-4 md:px-5 border-b border-white/[0.05] flex-shrink-0 bg-[#0f0f17]/80">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-white/20 font-mono tracking-wide hidden sm:inline">TN-UGIP</span>
                <span className="text-white/15 hidden sm:inline">/</span>
                <span className="text-white/55 font-semibold">{viewLabels[activeView].title}</span>
              </div>
              <div className="ml-auto text-[11px] text-white/20 hidden xl:block">
                {viewLabels[activeView].subtitle}
              </div>
            </div>

            {/* Panel content */}
            <div className="flex-1 overflow-hidden p-3 md:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeView}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={  { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="h-full"
                >
                  {renderPanel()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
