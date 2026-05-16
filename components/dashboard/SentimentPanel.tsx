"use client";
import { motion } from "framer-motion";
import { Heart, MessageSquare, Star } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";
import { sentimentData } from "@/lib/mockData";

const sentimentTrend = [
  { day: "Mon", positive: 18, neutral: 22, negative: 60 },
  { day: "Tue", positive: 20, neutral: 18, negative: 62 },
  { day: "Wed", positive: 22, neutral: 20, negative: 58 },
  { day: "Thu", positive: 19, neutral: 15, negative: 66 },
  { day: "Fri", positive: 24, neutral: 19, negative: 57 },
  { day: "Sat", positive: 28, neutral: 22, negative: 50 },
  { day: "Sun", positive: 23, neutral: 18, negative: 59 },
];

const testimonials = [
  { text: "Water tanker arrived within 4 hours. Very happy!", rating: 5, district: "Salem",      channel: "WhatsApp" },
  { text: "Road fixed in 3 days after I posted on Twitter. Great response!", rating: 4, district: "Coimbatore", channel: "Twitter" },
  { text: "Electricity issue resolved overnight. Government is improving!", rating: 5, district: "Erode",  channel: "App" },
  { text: "Still waiting for garbage clearance for 5 days. Please help.", rating: 2, district: "Madurai", channel: "App" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color?: string }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass border border-cyan-500/20 rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color ?? "#22d3ee" }}>{p.name}: {p.value}%</p>)}
    </div>
  );
};

export default function SentimentPanel() {
  return (
    <div className="flex flex-col h-full gap-3 overflow-hidden">
      <div className="flex-shrink-0">
        <h2 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
          <Heart size={15} className="text-pink-400" />
          Citizen Sentiment Intelligence
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-0.5 hidden sm:block">AI-powered sentiment analysis from grievances, reviews, and social media</p>
      </div>

      <div className="panel-split">
        <div className="panel-main space-y-3">
          {/* Sentiment trend */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Sentiment Trend – 7 Days</h3>
            <ResponsiveContainer width="100%" height={150}>
              <AreaChart data={sentimentTrend} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} stackOffset="expand">
                <defs>
                  {[{ id: "positive", color: "#22c55e" }, { id: "neutral", color: "#6b7280" }, { id: "negative", color: "#ef4444" }].map(g => (
                    <linearGradient key={g.id} id={`cs-${g.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={g.color} stopOpacity={0.6} />
                      <stop offset="95%" stopColor={g.color} stopOpacity={0.2} />
                    </linearGradient>
                  ))}
                </defs>
                <XAxis dataKey="day" tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${Math.round(v * 100)}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="negative" name="Negative" stackId="1" stroke="#ef4444" fill="url(#cs-negative)" />
                <Area type="monotone" dataKey="neutral"  name="Neutral"  stackId="1" stroke="#6b7280" fill="url(#cs-neutral)"  />
                <Area type="monotone" dataKey="positive" name="Positive" stackId="1" stroke="#22c55e" fill="url(#cs-positive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Testimonials */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={13} className="text-cyan-400" />
              <h3 className="text-sm font-semibold text-white">Citizen Feedback</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className={`glass border rounded-xl p-3 ${t.rating >= 4 ? "border-emerald-500/20" : "border-red-500/20"}`}>
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={9} className={s <= t.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-700"} />
                    ))}
                    <span className="ml-auto text-xs text-slate-500">{t.district}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="text-[10px] text-slate-600 mt-1.5">{t.channel}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* District satisfaction */}
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Satisfaction by District</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {[
                { district: "Trichy",      score: 8.3, pct: 83 },
                { district: "Coimbatore",  score: 7.9, pct: 79 },
                { district: "Chennai",     score: 7.7, pct: 77 },
                { district: "Madurai",     score: 7.4, pct: 74 },
                { district: "Salem",       score: 7.2, pct: 72 },
                { district: "Erode",       score: 6.9, pct: 69 },
              ].map(d => (
                <div key={d.district} className="flex items-center gap-3">
                  <div className="w-20 flex-shrink-0 text-xs text-slate-400">{d.district}</div>
                  <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${d.pct}%` }} transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" />
                  </div>
                  <div className="text-xs font-mono text-white w-8 flex-shrink-0">{d.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="panel-sidebar space-y-3">
          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Sentiment Distribution</h3>
            <div className="flex justify-center mb-3">
              <ResponsiveContainer width="100%" height={130}>
                <PieChart>
                  <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={32} outerRadius={55} dataKey="value" strokeWidth={0}>
                    {sentimentData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            {sentimentData.map(s => (
              <div key={s.category} className="flex items-center justify-between mb-1.5 text-xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                  <span className="text-slate-400">{s.category}</span>
                </div>
                <span className="font-mono text-white">{s.value}%</span>
              </div>
            ))}
          </div>

          <div className="glass border border-cyan-500/10 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Key Metrics</h3>
            {[
              { label: "Avg. Satisfaction",     value: "7.8/10", color: "text-emerald-400" },
              { label: "Positive Feedback",      value: "13%",    color: "text-green-400"   },
              { label: "Negative Trend",         value: "73%",    color: "text-red-400"     },
              { label: "Resolved Satisfaction",  value: "8.9/10", color: "text-cyan-400"    },
              { label: "Response Approval",      value: "82%",    color: "text-indigo-400"  },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between text-xs mb-2">
                <span className="text-slate-500">{m.label}</span>
                <span className={`font-mono font-bold ${m.color}`}>{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
