// Realistic-ish dummy climate data for India
export const INDIAN_STATES = [
  { code: "MH", name: "Maharashtra", lat: 19.7515, lng: 75.7139 },
  { code: "KA", name: "Karnataka", lat: 15.3173, lng: 75.7139 },
  { code: "TN", name: "Tamil Nadu", lat: 11.1271, lng: 78.6569 },
  { code: "KL", name: "Kerala", lat: 10.8505, lng: 76.2711 },
  { code: "GJ", name: "Gujarat", lat: 22.2587, lng: 71.1924 },
  { code: "RJ", name: "Rajasthan", lat: 27.0238, lng: 74.2179 },
  { code: "UP", name: "Uttar Pradesh", lat: 26.8467, lng: 80.9462 },
  { code: "WB", name: "West Bengal", lat: 22.9868, lng: 87.855 },
  { code: "OR", name: "Odisha", lat: 20.9517, lng: 85.0985 },
  { code: "AS", name: "Assam", lat: 26.2006, lng: 92.9376 },
  { code: "PB", name: "Punjab", lat: 31.1471, lng: 75.3412 },
  { code: "MP", name: "Madhya Pradesh", lat: 22.9734, lng: 78.6569 },
  { code: "AP", name: "Andhra Pradesh", lat: 15.9129, lng: 79.74 },
  { code: "TG", name: "Telangana", lat: 18.1124, lng: 79.0193 },
  { code: "BR", name: "Bihar", lat: 25.0961, lng: 85.3131 },
] as const;

export type IndianState = (typeof INDIAN_STATES)[number];

export const TOP_METRICS = {
  rainfallMm: 142.8,
  rainfallTrend: +12.4,
  temperatureC: 31.6,
  temperatureTrend: -0.8,
  predictedRainfallMm: 168.2,
  predictedTempC: 33.1,
  climateHealthScore: 72,
  aiConfidence: 94.6,
  activeAlerts: 7,
  modelAccuracy: 96.2,
};

export const RAINFALL_TIMESERIES = Array.from({ length: 30 }, (_, i) => ({
  day: `D-${30 - i}`,
  actual: Math.round(40 + Math.sin(i / 3) * 30 + Math.random() * 25),
  predicted: Math.round(45 + Math.sin(i / 3 + 0.4) * 30 + Math.random() * 18),
}));

export const TEMP_TIMESERIES = Array.from({ length: 30 }, (_, i) => ({
  day: `D-${30 - i}`,
  min: Math.round(22 + Math.sin(i / 5) * 3 + Math.random() * 2),
  max: Math.round(33 + Math.sin(i / 5) * 4 + Math.random() * 3),
  avg: Math.round(28 + Math.sin(i / 5) * 3 + Math.random() * 2),
}));

export const SEASONAL_DATA = [
  { season: "Winter", rainfall: 35, temperature: 18, anomaly: -2.1 },
  { season: "Pre-Monsoon", rainfall: 78, temperature: 31, anomaly: +1.4 },
  { season: "Monsoon", rainfall: 412, temperature: 28, anomaly: +0.6 },
  { season: "Post-Monsoon", rainfall: 122, temperature: 26, anomaly: -0.3 },
];

export const PREDICTIONS = [
  { horizon: "Tomorrow", rainfall: 24, temp: 32.1, confidence: 97, risk: "Low" as const },
  { horizon: "3 Days", rainfall: 88, temp: 31.4, confidence: 92, risk: "Moderate" as const },
  { horizon: "7 Days", rainfall: 214, temp: 30.2, confidence: 86, risk: "High" as const },
  { horizon: "14 Days", rainfall: 380, temp: 29.6, confidence: 74, risk: "Severe" as const },
];

export const FORECAST_TIMELINE = Array.from({ length: 14 }, (_, i) => ({
  day: `+${i + 1}d`,
  rainfall: Math.round(20 + Math.sin(i / 2) * 40 + Math.random() * 30),
  confidence: Math.max(60, 99 - i * 2 - Math.random() * 5),
  temp: Math.round(28 + Math.sin(i / 3) * 4 + Math.random() * 2),
}));

export const ALERTS = [
  {
    id: "ALR-2901",
    type: "Flood",
    severity: "Severe",
    state: "Assam",
    issued: "2h ago",
    message: "Brahmaputra discharge crossing danger mark in 3 districts.",
  },
  {
    id: "ALR-2902",
    type: "Heatwave",
    severity: "High",
    state: "Rajasthan",
    issued: "4h ago",
    message: "Surface temperature forecast 46.8°C for next 72 hours.",
  },
  {
    id: "ALR-2903",
    type: "Cyclone",
    severity: "Moderate",
    state: "Odisha",
    issued: "6h ago",
    message: "Low-pressure system intensifying in Bay of Bengal.",
  },
  {
    id: "ALR-2904",
    type: "Drought",
    severity: "Moderate",
    state: "Karnataka",
    issued: "12h ago",
    message: "Soil moisture index dropped below 0.18 in 7 districts.",
  },
  {
    id: "ALR-2905",
    type: "Glacial Melt",
    severity: "Low",
    state: "Uttarakhand",
    issued: "1d ago",
    message: "Accelerated melt detected on Gangotri snout via INSAT-3DR.",
  },
];

export const RECENT_EVENTS = [
  { time: "06:14 IST", event: "Model TRINETRA-v4.2 ingested ISRO MOSDAC swath", tag: "Ingest" },
  { time: "06:02 IST", event: "Flood probability raised for Dhubri district", tag: "Forecast" },
  { time: "05:48 IST", event: "INSAT-3DR scan completed for South Peninsula", tag: "Satellite" },
  { time: "05:30 IST", event: "Heatwave threshold breached in Bikaner", tag: "Alert" },
  { time: "05:11 IST", event: "Digital Twin sync — 14 states updated", tag: "Twin" },
  { time: "04:50 IST", event: "Scenario S-118 archived — Δrainfall +18%", tag: "Sim" },
];

export const SYSTEM_STATUS = [
  { name: "Ingest Pipeline", status: "Nominal", uptime: 99.98 },
  { name: "Inference Cluster", status: "Nominal", uptime: 99.91 },
  { name: "INSAT Link", status: "Degraded", uptime: 97.42 },
  { name: "MOSDAC API", status: "Nominal", uptime: 99.7 },
  { name: "Digital Twin Sync", status: "Nominal", uptime: 99.85 },
];

export const RISK_BREAKDOWN = [
  { name: "Flood", value: 68, color: "#3B82F6" },
  { name: "Heatwave", value: 81, color: "#F59E0B" },
  { name: "Drought", value: 42, color: "#EF4444" },
  { name: "Cyclone", value: 27, color: "#06B6D4" },
];

export const STATE_CLIMATE: Record<
  string,
  { rainfall: number; temp: number; risk: string; health: number; alerts: number }
> = Object.fromEntries(
  INDIAN_STATES.map((s) => [
    s.code,
    {
      rainfall: Math.round(20 + Math.random() * 280),
      temp: Math.round(22 + Math.random() * 18),
      risk: ["Low", "Moderate", "High", "Severe"][Math.floor(Math.random() * 4)],
      health: Math.round(50 + Math.random() * 45),
      alerts: Math.floor(Math.random() * 5),
    },
  ]),
);

export const DATASETS = [
  { name: "INSAT-3DR L1B", size: "4.2 GB", updated: "12 min ago" },
  { name: "MOSDAC Rainfall Grid", size: "812 MB", updated: "28 min ago" },
  { name: "IMD Station Network", size: "146 MB", updated: "1 h ago" },
  { name: "SCATSAT-1 Winds", size: "1.1 GB", updated: "3 h ago" },
];

export const REPORTS_LIST = [
  { id: "RPT-4421", title: "Monsoon Outlook — Western Ghats", date: "2026-06-22", pages: 42 },
  { id: "RPT-4420", title: "Heatwave Vulnerability — North India", date: "2026-06-18", pages: 28 },
  { id: "RPT-4419", title: "Cyclone Track Analysis — Bay of Bengal", date: "2026-06-12", pages: 56 },
  { id: "RPT-4418", title: "Drought Index Update — Deccan Plateau", date: "2026-06-05", pages: 34 },
];
