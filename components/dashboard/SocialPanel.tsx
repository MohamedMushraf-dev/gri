"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe, X, Camera, MessageSquare, TrendingUp,
  TrendingDown, Minus, Hash, Eye, Heart, Repeat2, AlertTriangle, Cpu
} from "lucide-react";
import { socialTrends, sentimentData } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const socialVolumeData = [
  { hour: "00:00", twitter: 120, instagram: 45, whatsapp: 340 },
  { hour: "04:00", twitter: 89, instagram: 32, whatsapp: 198 },
  { hour: "08:00", twitter: 445, instagram: 234, whatsapp: 892 },
  { hour: "12:00", twitter: 678, instagram: 412, whatsapp: 1234 },
  { hour: "16:00", twitter: 891, instagram: 543, whatsapp: 1567 },
  { hour: "20:00", twitter: 1243, instagram: 789, whatsapp: 2134 },
  { hour: "Now", twitter: 1876, instagram: 1124, whatsapp: 3421 },
];

const trendingPosts = [
  {
    platform: "twitter",
    user: "@SalemCitizen_TN",
    text: "Day 3 without water in #SalemZone3. Kids can't go to school. @CMOTamilNadu please help! #SalemWaterCrisis",
    likes: 2341,
    retweets: 891,
    views: 48200,
    sentiment: "negative",
    time: "42 min ago",
  },
  {
    platform: "instagram",
    user: "@coimbatore_news",
    text: "BREAKING: Massive potholes on RS Puram main road causing accidents. 3 injuries reported this morning. #CoimbatoreRoads #TNGovt",
    likes: 4521,
    retweets: 234,
    views: 89400,
    sentiment: "negative",
    time: "1h ago",
  },
  {
    platform: "twitter",
    user: "@TNGovtHelps",
    text: "Tamil Nadu Water Supply Board resolves 1,542 complaints in Salem Zone 3 area. Tankers deployed within 2 hours. #GoodGovernance",
    likes: 3210,
    retweets: 1243,
    views: 67800,
    sentiment: "positive",
    time: "2h ago",
  },
  {
    platform: "twitter",
    user: "@ErodeAlert",
    text: "Power cut since yesterday evening in #Erode textile area. Over 200 factories shut down. TNEB not responding. #ErodeBlackout",
    likes: 1892,
    retweets: 567,
    views: 34100,
    sentiment: "negative",
    time: "18h ago",
  },
];

const keywords = [
  { word: "water", count: 8421, color: "#22d3ee" },
  { word: "water crisis", count: 4123, color: "#22d3ee" },
  { word: "pothole", count: 3214, color: "#f97316" },
  { word: "electricity", count: 2891, color: "#eab308" },
  { word: "garbage", count: 2341, color: "#10b981" },
  { word: "tanker", count: 1982, color: "#22d3ee" },
  { word: "blackout", count: 1654, color: "#eab308" },
  { word: "road damage", count: 1421, color: "#f97316" },
  { word: "sewage", count: 1234, color: "#6b7280" },
  { word: "bus route", count: 987, color: "#818cf8" },
];

export default function SocialPanel() {
  const [activeTab, setActiveTab] = useState<"trending" | "keywords" | "sentiment">("trending");
  const [liveCount, setLiveCount] = useState(13421);

  useEffect(() => {
    const t = setInterval(() => setLiveCount(c => c + Math.floor(Math.random() * 12)), 3000);
    return () => clearInterval(t);
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div className="glass border border-cyan-500/20 rounded-lg px-3 py-2 text-sm">
          <p className="text-slate-400 mb-1">{label}</p>
          {payload.map((p: any) => (
            <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value?.toLocaleString()}</p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Globe size={16} className="text-cyan-400" />
            Social Media Intelligence Monitor
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">Real-time Twitter/X · Instagram · WhatsApp trend analysis</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-400 rounded-full blink" />
            <span className="text-slate-400">Monitoring</span>
          </div>
          <div className="bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            <span className="font-mono text-cyan-400">{liveCount.toLocaleString("en-IN")}</span>
            <span className="text-slate-500 ml-1">mentions today</span>
          </div>
        </div>
      </div>

      {/* Volume Chart */}
      <div className="glass border border-cyan-500/10 rounded-xl p-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-semibold text-white">Social Mention Volume – Today</h3>
          <div className="flex items-center gap-4 text-xs">
            {[
              { label: "Twitter/X", color: "#1d9bf0" },
              { label: "Instagram", color: "#ec4899" },
              { label: "WhatsApp", color: "#22c55e" },
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                <span className="text-slate-400">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={socialVolumeData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              {[
                { id: "twitter", color: "#1d9bf0" },
                { id: "instagram", color: "#ec4899" },
                { id: "whatsapp", color: "#22c55e" },
              ].map(g => (
                <linearGradient key={g.id} id={`color-${g.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={g.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={g.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <XAxis dataKey="hour" tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#475569", fontSize: 9 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="twitter" name="Twitter/X" stroke="#1d9bf0" strokeWidth={1.5} fill="url(#color-twitter)" />
            <Area type="monotone" dataKey="instagram" name="Instagram" stroke="#ec4899" strokeWidth={1.5} fill="url(#color-instagram)" />
            <Area type="monotone" dataKey="whatsapp" name="WhatsApp" stroke="#22c55e" strokeWidth={1.5} fill="url(#color-whatsapp)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="panel-split">
        {/* Trending hashtags + posts */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {/* Hashtag trends */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Hash size={13} className="text-cyan-400" />
              <h3 className="text-base font-semibold text-white">Trending Hashtags</h3>
            </div>
            <div className="space-y-2">
              {socialTrends.map((t, i) => (
                <motion.div
                  key={t.hashtag}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${t.trend === "viral" ? "bg-red-500 blink" : t.trend === "trending" ? "bg-orange-500" : "bg-yellow-500"}`} />
                        <span className="text-sm text-white font-medium">{t.hashtag}</span>
                        <span className={cn(
                          "text-xs px-1.5 py-0.5 rounded-full",
                          t.platform === "twitter" ? "bg-sky-500/20 text-sky-400" : "bg-pink-500/20 text-pink-400"
                        )}>
                          {t.platform === "twitter" ? "𝕏" : "IG"}
                        </span>
                        <span className={cn(
                          "text-xs px-1.5 py-0.5 rounded-full",
                          t.trend === "viral" ? "bg-red-500/20 text-red-400" : t.trend === "trending" ? "bg-orange-500/20 text-orange-400" : "bg-yellow-500/20 text-yellow-400"
                        )}>
                          {t.trend}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono text-white">{t.mentions.toLocaleString("en-IN")}</span>
                        {t.sentiment === "negative" ? <TrendingUp size={9} className="text-red-400" /> : <TrendingDown size={9} className="text-green-400" />}
                      </div>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((t.mentions / 8500) * 100, 100)}%` }}
                        transition={{ duration: 0.8 }}
                        className={`h-full rounded-full ${t.sentiment === "negative" ? "bg-red-500" : "bg-emerald-500"}`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Viral posts */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Cpu size={13} className="text-cyan-400" />
              <h3 className="text-base font-semibold text-white">AI-Monitored Viral Posts</h3>
            </div>
            <div className="space-y-2">
              {trendingPosts.map((post, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={cn(
                    "glass border rounded-xl p-3",
                    post.sentiment === "negative" ? "border-red-500/15 bg-red-500/5" : "border-emerald-500/15 bg-emerald-500/5"
                  )}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${post.platform === "twitter" ? "bg-sky-500/20 text-sky-400" : "bg-pink-500/20 text-pink-400"}`}>
                        {post.platform === "twitter" ? "𝕏 Twitter" : "📷 Instagram"}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">{post.user}</span>
                    </div>
                    <span className="text-xs text-slate-600">{post.time}</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-2">{post.text}</p>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-1"><Heart size={9} className="text-pink-400" />{post.likes.toLocaleString("en-IN")}</div>
                    <div className="flex items-center gap-1"><Repeat2 size={9} className="text-green-400" />{post.retweets.toLocaleString()}</div>
                    <div className="flex items-center gap-1"><Eye size={9} />{post.views.toLocaleString("en-IN")}</div>
                    <div className={`ml-auto text-xs px-1.5 py-0.5 rounded-full ${post.sentiment === "negative" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}>
                      {post.sentiment}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Keywords + Sentiment */}
        <div className="panel-sidebar space-y-3">
          {/* Keywords */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">AI Keyword Extraction</h3>
            <div className="space-y-2">
              {keywords.map((k, i) => (
                <div key={k.word} className="flex items-center gap-2">
                  <div className="flex-1 text-sm text-slate-300">{k.word}</div>
                  <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(k.count / 8500) * 100}%` }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="h-full rounded-full"
                      style={{ background: k.color }}
                    />
                  </div>
                  <div className="text-xs font-mono text-slate-400 w-12 text-right">{k.count.toLocaleString("en-IN")}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sentiment pie */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-base font-semibold text-white mb-3">Overall Sentiment</h3>
            <div className="flex justify-center mb-3">
              <ResponsiveContainer width={120} height={120}>
                <PieChart>
                  <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={32} outerRadius={55} dataKey="value" strokeWidth={0}>
                    {sentimentData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-1.5">
              {sentimentData.map(s => (
                <div key={s.category} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-slate-400">{s.category}</span>
                  </div>
                  <span className="font-mono text-white">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Alert triggers */}
          <div className="glass border border-orange-500/15 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={12} className="text-orange-400" />
              <h3 className="text-base font-semibold text-white">AI-Triggered Alerts</h3>
            </div>
            <div className="space-y-2">
              {[
                { alert: "#SalemWaterCrisis going viral – govt response needed", level: "critical" },
                { alert: "Negative sentiment spike in Erode (+67% in 2h)", level: "high" },
                { alert: "Celebrity tweet amplifying Coimbatore pothole issue", level: "medium" },
              ].map((a, i) => (
                <div key={i} className={cn(
                  "p-2 rounded-lg border text-xs",
                  a.level === "critical" ? "bg-red-500/5 border-red-500/20 text-red-300" :
                  a.level === "high" ? "bg-orange-500/5 border-orange-500/20 text-orange-300" :
                  "bg-yellow-500/5 border-yellow-500/20 text-yellow-300"
                )}>
                  {a.alert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
