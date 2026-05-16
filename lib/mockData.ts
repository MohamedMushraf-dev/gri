export type Severity = "critical" | "high" | "medium" | "low";
export type GrievanceStatus = "received" | "ai_processed" | "clustered" | "assigned" | "escalated" | "in_progress" | "resolved" | "notified";
export type Channel = "mobile_app" | "web_portal" | "whatsapp" | "phone" | "physical" | "twitter" | "instagram" | "chatbot" | "collector";

export interface Grievance {
  id: string;
  citizenText: string;
  aiExtracted: string;
  department: string;
  location: { district: string; constituency: string; ward: string; street?: string };
  severity: Severity;
  channel: Channel;
  clusterId: string;
  status: GrievanceStatus;
  confidence: number;
  timestamp: string;
  category: string;
}

export interface Cluster {
  id: string;
  title: string;
  category: string;
  district: string;
  affectedStreets: number;
  totalGrievances: number;
  severity: Severity;
  trend: "increasing" | "stable" | "decreasing";
  affectedPopulation: number;
  department: string;
  created: string;
  status: "active" | "in_progress" | "resolved";
  similarityScore: number;
  constituencyCount: number;
}

export interface District {
  id: string;
  name: string;
  totalGrievances: number;
  critical: number;
  resolved: number;
  resolutionRate: number;
  lat: number;
  lng: number;
  intensity: number;
  topIssue: string;
  constituencies: number;
}

export interface Department {
  id: string;
  name: string;
  icon: string;
  totalComplaints: number;
  resolved: number;
  pending: number;
  escalated: number;
  avgSLADays: number;
  resolutionRate: number;
  trend: number;
  color: string;
}

// ------- KPI Data -------
export const kpiData = {
  totalToday: 14823,
  aiClustered: 2847,
  criticalIssues: 312,
  resolutionRate: 78.4,
  avgResolutionHours: 38.2,
  satisfactionScore: 7.8,
  topDistrict: "Salem",
  topDepartment: "Water Supply",
  totalThisWeek: 94210,
  newLastHour: 847,
};

// ------- Live Grievances -------
export const liveGrievances: Grievance[] = [
  {
    id: "GRV-2024-089421",
    citizenText: "Neerum 3 naalaa varala sir, Salem Zone 3-la irukkom. Pillaikku school pogganum.",
    aiExtracted: "Water supply disruption – Salem Zone 3. Duration: 3+ days. Critical household impact.",
    department: "Water Supply Board",
    location: { district: "Salem", constituency: "Salem West", ward: "Ward 14", street: "Anna Nagar 3rd Cross" },
    severity: "critical",
    channel: "whatsapp",
    clusterId: "CLU-WSB-SAL-0012",
    status: "clustered",
    confidence: 97.3,
    timestamp: "2 min ago",
    category: "Water Supply",
  },
  {
    id: "GRV-2024-089419",
    citizenText: "Entire Coimbatore RS Puram main road has huge potholes. Three bikes fell this morning.",
    aiExtracted: "Road damage with accident risk – RS Puram Main Road, Coimbatore. Injury incidents reported.",
    department: "Public Works Department",
    location: { district: "Coimbatore", constituency: "RS Puram", ward: "Ward 5", street: "RS Puram Main Road" },
    severity: "high",
    channel: "twitter",
    clusterId: "CLU-PWD-CBE-0008",
    status: "escalated",
    confidence: 94.1,
    timestamp: "4 min ago",
    category: "Road Infrastructure",
  },
  {
    id: "GRV-2024-089415",
    citizenText: "Garbage not collected for 5 days in Madurai Bypass Road. Dengue risk high.",
    aiExtracted: "Garbage collection failure – Madurai Bypass Road. 5-day accumulation. Public health risk.",
    department: "Municipal Administration",
    location: { district: "Madurai", constituency: "Madurai Central", ward: "Ward 22", street: "Bypass Road Sector 4" },
    severity: "high",
    channel: "mobile_app",
    clusterId: "CLU-MUN-MDU-0019",
    status: "assigned",
    confidence: 91.8,
    timestamp: "7 min ago",
    category: "Sanitation",
  },
  {
    id: "GRV-2024-089410",
    citizenText: "Power cut running since yesterday evening in Erode textile area. Our machines stopped.",
    aiExtracted: "Prolonged electricity outage – Erode Textile Zone. 18+ hours. Commercial & residential impact.",
    department: "TNEB",
    location: { district: "Erode", constituency: "Erode East", ward: "Ward 9", street: "Textile Market Road" },
    severity: "critical",
    channel: "phone",
    clusterId: "CLU-TNEB-ERD-0005",
    status: "in_progress",
    confidence: 98.2,
    timestamp: "11 min ago",
    category: "Electricity",
  },
  {
    id: "GRV-2024-089407",
    citizenText: "Bus route 21B stopped running from Tiruppur Palladam Road. 500+ workers affected daily.",
    aiExtracted: "Bus service disruption – Route 21B, Tiruppur-Palladam. Mass transport failure. Worker commute impacted.",
    department: "TNSTC",
    location: { district: "Tiruppur", constituency: "Tiruppur South", ward: "Ward 31", street: "Palladam Main Road" },
    severity: "medium",
    channel: "instagram",
    clusterId: "CLU-TNSTC-TPR-0003",
    status: "ai_processed",
    confidence: 88.6,
    timestamp: "14 min ago",
    category: "Transport",
  },
  {
    id: "GRV-2024-089402",
    citizenText: "Sewage overflow in Chennai T Nagar market street. Very bad smell. Shops closing early.",
    aiExtracted: "Sewage overflow – T. Nagar Market Street, Chennai. Commercial area health hazard.",
    department: "Greater Chennai Corporation",
    location: { district: "Chennai", constituency: "T. Nagar", ward: "Ward 143", street: "Market Street" },
    severity: "high",
    channel: "web_portal",
    clusterId: "CLU-GCC-CHN-0041",
    status: "clustered",
    confidence: 95.7,
    timestamp: "18 min ago",
    category: "Drainage & Sewage",
  },
  {
    id: "GRV-2024-089398",
    citizenText: "Hospital staff rude behaviour with patients at Trichy GH. Old man made to wait 4 hours.",
    aiExtracted: "Healthcare service failure – Government Hospital Trichy. Patient treatment complaint. Administrative issue.",
    department: "Health & Family Welfare",
    location: { district: "Trichy", constituency: "Trichy West", ward: "Ward 7", street: "GH Campus Road" },
    severity: "medium",
    channel: "chatbot",
    clusterId: "CLU-HFW-TRY-0007",
    status: "received",
    confidence: 82.4,
    timestamp: "21 min ago",
    category: "Healthcare",
  },
  {
    id: "GRV-2024-089394",
    citizenText: "Street lights not working in our area for 2 weeks. Very dangerous at night.",
    aiExtracted: "Street lighting failure – Salem New Colony. Duration: 14+ days. Public safety risk at night.",
    department: "Municipal Administration",
    location: { district: "Salem", constituency: "Salem East", ward: "Ward 18", street: "New Colony Road" },
    severity: "medium",
    channel: "physical",
    clusterId: "CLU-MUN-SAL-0022",
    status: "assigned",
    confidence: 90.1,
    timestamp: "25 min ago",
    category: "Street Lighting",
  },
];

// ------- AI Clusters -------
export const aiClusters: Cluster[] = [
  {
    id: "CLU-WSB-SAL-0012",
    title: "Water Supply Failure – Salem Zone 3",
    category: "Water Supply",
    district: "Salem",
    affectedStreets: 11,
    totalGrievances: 1542,
    severity: "critical",
    trend: "increasing",
    affectedPopulation: 48600,
    department: "Water Supply Board",
    created: "2024-01-15 06:00",
    status: "active",
    similarityScore: 96.8,
    constituencyCount: 3,
  },
  {
    id: "CLU-PWD-CBE-0008",
    title: "Road Damage Cluster – Coimbatore Central",
    category: "Road Infrastructure",
    district: "Coimbatore",
    affectedStreets: 24,
    totalGrievances: 987,
    severity: "high",
    trend: "stable",
    affectedPopulation: 32100,
    department: "Public Works Department",
    created: "2024-01-14 09:00",
    status: "in_progress",
    similarityScore: 91.2,
    constituencyCount: 4,
  },
  {
    id: "CLU-TNEB-ERD-0005",
    title: "Electricity Outage – Erode Textile Belt",
    category: "Electricity",
    district: "Erode",
    affectedStreets: 8,
    totalGrievances: 743,
    severity: "critical",
    trend: "increasing",
    affectedPopulation: 21400,
    department: "Tamil Nadu Electricity Board",
    created: "2024-01-15 14:00",
    status: "active",
    similarityScore: 98.4,
    constituencyCount: 2,
  },
  {
    id: "CLU-MUN-MDU-0019",
    title: "Garbage Accumulation – Madurai South Zone",
    category: "Sanitation",
    district: "Madurai",
    affectedStreets: 16,
    totalGrievances: 612,
    severity: "high",
    trend: "increasing",
    affectedPopulation: 18900,
    department: "Municipal Administration",
    created: "2024-01-13 11:00",
    status: "active",
    similarityScore: 89.7,
    constituencyCount: 3,
  },
  {
    id: "CLU-GCC-CHN-0041",
    title: "Drainage Overflow – Chennai T.Nagar-Mylapore",
    category: "Drainage & Sewage",
    district: "Chennai",
    affectedStreets: 31,
    totalGrievances: 2104,
    severity: "high",
    trend: "stable",
    affectedPopulation: 76200,
    department: "Greater Chennai Corporation",
    created: "2024-01-12 08:00",
    status: "in_progress",
    similarityScore: 94.1,
    constituencyCount: 6,
  },
  {
    id: "CLU-TNSTC-TPR-0003",
    title: "Bus Route Disruption – Tiruppur Zone B",
    category: "Transport",
    district: "Tiruppur",
    affectedStreets: 0,
    totalGrievances: 389,
    severity: "medium",
    trend: "stable",
    affectedPopulation: 12400,
    department: "TNSTC",
    created: "2024-01-14 07:00",
    status: "in_progress",
    similarityScore: 87.3,
    constituencyCount: 2,
  },
];

// ------- Districts -------
export const districts: District[] = [
  { id: "salem", name: "Salem", totalGrievances: 3842, critical: 312, resolved: 2901, resolutionRate: 75.5, lat: 11.6643, lng: 78.146, intensity: 0.92, topIssue: "Water Supply", constituencies: 11 },
  { id: "chennai", name: "Chennai", totalGrievances: 6210, critical: 521, resolved: 5109, resolutionRate: 82.3, lat: 13.0827, lng: 80.2707, intensity: 1.0, topIssue: "Drainage", constituencies: 17 },
  { id: "coimbatore", name: "Coimbatore", totalGrievances: 2941, critical: 198, resolved: 2344, resolutionRate: 79.7, lat: 11.0168, lng: 76.9558, intensity: 0.74, topIssue: "Road Damage", constituencies: 11 },
  { id: "madurai", name: "Madurai", totalGrievances: 2654, critical: 187, resolved: 2089, resolutionRate: 78.7, lat: 9.9252, lng: 78.1198, intensity: 0.68, topIssue: "Sanitation", constituencies: 9 },
  { id: "tiruppur", name: "Tiruppur", totalGrievances: 1923, critical: 124, resolved: 1501, resolutionRate: 78.1, lat: 11.1085, lng: 77.3411, intensity: 0.52, topIssue: "Transport", constituencies: 6 },
  { id: "erode", name: "Erode", totalGrievances: 1741, critical: 156, resolved: 1312, resolutionRate: 75.4, lat: 11.341, lng: 77.7172, intensity: 0.48, topIssue: "Electricity", constituencies: 7 },
  { id: "trichy", name: "Trichy", totalGrievances: 2187, critical: 143, resolved: 1819, resolutionRate: 83.2, lat: 10.7905, lng: 78.7047, intensity: 0.61, topIssue: "Healthcare", constituencies: 9 },
  { id: "tirunelveli", name: "Tirunelveli", totalGrievances: 1621, critical: 98, resolved: 1298, resolutionRate: 80.1, lat: 8.7139, lng: 77.7567, intensity: 0.44, topIssue: "Water Supply", constituencies: 7 },
  { id: "vellore", name: "Vellore", totalGrievances: 1456, critical: 87, resolved: 1134, resolutionRate: 77.9, lat: 12.9165, lng: 79.1325, intensity: 0.39, topIssue: "Road Damage", constituencies: 6 },
  { id: "kancheepuram", name: "Kancheepuram", totalGrievances: 1289, critical: 76, resolved: 1023, resolutionRate: 79.4, lat: 12.8185, lng: 79.6947, intensity: 0.35, topIssue: "Sanitation", constituencies: 7 },
];

// ------- Departments -------
export const departments: Department[] = [
  { id: "wsb", name: "Water Supply Board", icon: "Droplets", totalComplaints: 4821, resolved: 3741, pending: 892, escalated: 188, avgSLADays: 4.2, resolutionRate: 77.6, trend: -3.2, color: "#22d3ee" },
  { id: "tneb", name: "TNEB Electricity", icon: "Zap", totalComplaints: 3214, resolved: 2789, pending: 321, escalated: 104, avgSLADays: 1.8, resolutionRate: 86.8, trend: 2.1, color: "#eab308" },
  { id: "pwd", name: "Public Works Dept", icon: "Construction", totalComplaints: 2841, resolved: 2102, pending: 621, escalated: 118, avgSLADays: 8.7, resolutionRate: 74.0, trend: -1.4, color: "#f97316" },
  { id: "tnstc", name: "TNSTC Transport", icon: "Bus", totalComplaints: 1923, resolved: 1542, pending: 302, escalated: 79, avgSLADays: 3.1, resolutionRate: 80.2, trend: 1.8, color: "#818cf8" },
  { id: "mun", name: "Municipal Administration", icon: "Building2", totalComplaints: 3512, resolved: 2701, pending: 688, escalated: 123, avgSLADays: 5.4, resolutionRate: 76.9, trend: -0.8, color: "#10b981" },
  { id: "health", name: "Health & Family Welfare", icon: "HeartPulse", totalComplaints: 1612, resolved: 1398, pending: 187, escalated: 27, avgSLADays: 2.3, resolutionRate: 86.7, trend: 3.4, color: "#ec4899" },
  { id: "rev", name: "Revenue & Land", icon: "FileStack", totalComplaints: 2104, resolved: 1589, pending: 432, escalated: 83, avgSLADays: 12.4, resolutionRate: 75.5, trend: -2.1, color: "#a78bfa" },
];

// ------- Time Series -------
export const weeklyTrend = [
  { day: "Mon", grievances: 11240, resolved: 9102, critical: 287 },
  { day: "Tue", grievances: 12810, resolved: 10234, critical: 312 },
  { day: "Wed", grievances: 10987, resolved: 9012, critical: 241 },
  { day: "Thu", grievances: 13421, resolved: 11234, critical: 356 },
  { day: "Fri", grievances: 14210, resolved: 11897, critical: 402 },
  { day: "Sat", grievances: 9876, resolved: 8234, critical: 189 },
  { day: "Sun", grievances: 7654, resolved: 6543, critical: 142 },
];

export const hourlyInflow = [
  { hour: "00:00", count: 124 }, { hour: "02:00", count: 89 },
  { hour: "04:00", count: 67 }, { hour: "06:00", count: 312 },
  { hour: "08:00", count: 892 }, { hour: "10:00", count: 1204 },
  { hour: "12:00", count: 987 }, { hour: "14:00", count: 1102 },
  { hour: "16:00", count: 1341 }, { hour: "18:00", count: 1489 },
  { hour: "20:00", count: 1124 }, { hour: "22:00", count: 567 },
];

export const categoryDistribution = [
  { name: "Water Supply", value: 28, color: "#22d3ee" },
  { name: "Road Damage", value: 19, color: "#f97316" },
  { name: "Sanitation", value: 16, color: "#10b981" },
  { name: "Electricity", value: 14, color: "#eab308" },
  { name: "Transport", value: 9, color: "#818cf8" },
  { name: "Healthcare", value: 7, color: "#ec4899" },
  { name: "Others", value: 7, color: "#6b7280" },
];

export const channelData = [
  { channel: "WhatsApp", count: 4821, pct: 32.5, color: "#22c55e" },
  { channel: "Mobile App", count: 3214, pct: 21.7, color: "#22d3ee" },
  { channel: "Phone", count: 2341, pct: 15.8, color: "#f97316" },
  { channel: "Web Portal", count: 1891, pct: 12.7, color: "#818cf8" },
  { channel: "Twitter/X", count: 1203, pct: 8.1, color: "#1d9bf0" },
  { channel: "Chatbot", count: 742, pct: 5.0, color: "#a78bfa" },
  { channel: "Physical", count: 611, pct: 4.1, color: "#94a3b8" },
];

// ------- Sentiment -------
export const sentimentData = [
  { category: "Frustrated", value: 42, color: "#ef4444" },
  { category: "Concerned", value: 31, color: "#f97316" },
  { category: "Neutral", value: 14, color: "#6b7280" },
  { category: "Satisfied", value: 9, color: "#22c55e" },
  { category: "Appreciative", value: 4, color: "#22d3ee" },
];

// ------- Social Media -------
export const socialTrends = [
  { hashtag: "#SalemWaterCrisis", platform: "twitter", mentions: 8421, sentiment: "negative", trend: "viral", since: "3h ago" },
  { hashtag: "#TNRoadPotholes", platform: "twitter", mentions: 5213, sentiment: "negative", trend: "trending", since: "6h ago" },
  { hashtag: "#CoimbatoreFlood", platform: "instagram", mentions: 3841, sentiment: "negative", trend: "trending", since: "2h ago" },
  { hashtag: "#TNGovtHelps", platform: "twitter", mentions: 2104, sentiment: "positive", trend: "trending", since: "1d ago" },
  { hashtag: "#MaduraiSanitation", platform: "instagram", mentions: 1892, sentiment: "negative", trend: "rising", since: "8h ago" },
  { hashtag: "#ErodeBlackout", platform: "twitter", mentions: 1654, sentiment: "negative", trend: "viral", since: "18h ago" },
];

// ------- AI Insights -------
export const aiInsights = [
  {
    id: "INS-001",
    type: "prediction",
    severity: "critical",
    title: "Water Shortage Escalation Imminent – Salem East",
    description: "High probability (94.2%) of water shortage escalation in Salem East within 72 hours based on 340% increase in complaint volume over 48 hours and historical pipeline failure pattern.",
    confidence: 94.2,
    timeframe: "72 hours",
    affectedPop: 48600,
    action: "Dispatch Water Tankers to 11 affected streets. Escalate to Salem District Collector.",
  },
  {
    id: "INS-002",
    type: "alert",
    severity: "high",
    title: "Dengue Risk Spike – Madurai Zone 4 (Sanitation Failure)",
    description: "5-day garbage accumulation combined with standing water reports indicates high dengue vector breeding conditions. Pattern matches 2023 Madurai outbreak precursors.",
    confidence: 87.6,
    timeframe: "48 hours",
    affectedPop: 18900,
    action: "Emergency sanitation sweep required. Health dept notification advised.",
  },
  {
    id: "INS-003",
    type: "efficiency",
    severity: "medium",
    title: "PWD SLA Breach Trend – Coimbatore Road Cluster",
    description: "26 road damage grievances in Coimbatore Central constituency are approaching SLA deadline. Current resolution velocity insufficient to prevent breach.",
    confidence: 91.3,
    timeframe: "24 hours",
    affectedPop: 32100,
    action: "Reallocate 2 PWD teams from Coimbatore West. Prioritize arterial road repairs.",
  },
  {
    id: "INS-004",
    type: "opportunity",
    severity: "low",
    title: "Batch Resolution Opportunity – Chennai Drainage Cluster",
    description: "2,104 drainage grievances in T.Nagar-Mylapore area can be resolved by single main drain clearance operation. Estimated 87% grievance resolution efficiency.",
    confidence: 89.1,
    timeframe: "Immediate",
    affectedPop: 76200,
    action: "Single operation can resolve 1,830+ grievances. High ROI action.",
  },
];

// ------- Resolution Pipeline -------
export const resolutionPipeline = {
  received: 847,
  ai_processed: 612,
  clustered: 489,
  assigned: 334,
  escalated: 78,
  in_progress: 219,
  resolved: 11621,
  notified: 11234,
};

export const constituencyData = [
  { name: "Salem West", grievances: 521, resolved: 412, critical: 43, score: 79.1 },
  { name: "Salem East", grievances: 487, resolved: 356, critical: 67, score: 73.1 },
  { name: "Salem North", grievances: 432, resolved: 341, critical: 28, score: 78.9 },
  { name: "Omalur", grievances: 312, resolved: 267, critical: 21, score: 85.6 },
  { name: "Mettur", grievances: 298, resolved: 241, critical: 19, score: 80.9 },
  { name: "Attur", grievances: 276, resolved: 218, critical: 15, score: 79.0 },
  { name: "Yercaud", grievances: 189, resolved: 161, critical: 8, score: 85.2 },
  { name: "Rasipuram", grievances: 213, resolved: 174, critical: 11, score: 81.7 },
  { name: "Tiruchengode", grievances: 234, resolved: 187, critical: 14, score: 79.9 },
  { name: "Namakkal", grievances: 312, resolved: 251, critical: 22, score: 80.4 },
  { name: "Kolli Hills", grievances: 98, resolved: 89, critical: 4, score: 90.8 },
];
