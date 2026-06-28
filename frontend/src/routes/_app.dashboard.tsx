import { createFileRoute, Link } from "@tanstack/react-router";
import { StatCard } from "@/components/stat-card";
import { GlassCard } from "@/components/glass-card";
import { IndiaMapClient } from "@/components/india-map-client";
import {
  CloudRain, Thermometer, Brain, Heart, AlertTriangle, Droplets, Flame,
  Activity, Satellite, ArrowRight, Sparkles, Server, Database,
} from "lucide-react";
import {
  Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Line, LineChart,
} from "recharts";
import {
  TOP_METRICS, RAINFALL_TIMESERIES, ALERTS, RECENT_EVENTS, SYSTEM_STATUS, DATASETS,
} from "@/data/climate";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Mission Control · TRINETRA AI" }] }),
  component: Dashboard,
});

const severityTone: Record<string, string> = {
  Low: "text-success bg-success/10 border-success/20",
  Moderate: "text-warning bg-warning/10 border-warning/20",
  High: "text-danger bg-danger/10 border-danger/20",
  Severe: "text-danger bg-danger/15 border-danger/30",
};

function Dashboard() {
  return (
    <div className="space-y-4">
      {/* hero strip */}
      <GlassCard className="!p-0 overflow-hidden">
        <div className="relative px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-secondary/10 pointer-events-none" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.22em] text-secondary flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" /> Mission Control · TRINETRA-v4.2
            </p>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight mt-1">
              Good morning, Dr. Sharma. Climate posture is <span className="text-warning">Elevated</span>.
            </h1>
            <p className="text-sm text-muted-foreground mt-1">7 active advisories · 14 states under continuous observation · Next ingest in 4m 12s.</p>
          </div>
          <Link to="/scenario-simulator" className="relative inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-medium hover:opacity-95">
            Run Scenario <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </GlassCard>

      {/* stat row */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        <StatCard label="Current Rainfall" value={TOP_METRICS.rainfallMm} unit="mm" trend={TOP_METRICS.rainfallTrend} icon={CloudRain} tone="primary" />
        <StatCard label="Current Temp" value={TOP_METRICS.temperatureC} unit="°C" trend={TOP_METRICS.temperatureTrend} icon={Thermometer} tone="warning" />
        <StatCard label="Predicted Rainfall" value={TOP_METRICS.predictedRainfallMm} unit="mm" icon={Droplets} tone="secondary" hint="+24h horizon" />
        <StatCard label="Predicted Temp" value={TOP_METRICS.predictedTempC} unit="°C" icon={Flame} tone="danger" hint="+24h horizon" />
        <StatCard label="Climate Health" value={TOP_METRICS.climateHealthScore} unit="/100" decimals={0} icon={Heart} tone="success" />
        <StatCard label="AI Confidence" value={TOP_METRICS.aiConfidence} unit="%" icon={Brain} tone="secondary" />
        <StatCard label="Active Alerts" value={TOP_METRICS.activeAlerts} decimals={0} icon={AlertTriangle} tone="danger" />
      </div>

      {/* main grid: map + side */}
      <div className="grid gap-4 grid-cols-1 xl:grid-cols-3">
        <GlassCard className="xl:col-span-2 !p-0 overflow-hidden h-[560px] flex flex-col">
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Spatial Surface</p>
              <h2 className="font-semibold">India Climate Twin · Live</h2>
            </div>
            <div className="flex gap-1 text-xs">
              {["Rainfall", "Temperature", "Risk"].map((l, i) => (
                <span key={l} className={i === 0 ? "rounded-xl bg-primary/15 text-primary px-3 py-1.5 border border-primary/20" : "rounded-xl bg-white/5 px-3 py-1.5 text-muted-foreground"}>
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="flex-1 p-3">
            <IndiaMapClient layer="rainfall" />
          </div>
        </GlassCard>

        {/* right insights */}
        <div className="space-y-4">
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">AI Summary</h3>
              <Sparkles className="h-4 w-4 text-secondary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ensemble forecasts indicate a <span className="text-foreground font-medium">68% probability of above-normal rainfall</span> across the Western Ghats over the next 72 hours. Northwest plains show <span className="text-warning">heatwave persistence</span> with surface temperatures trending +2.1σ above climatology.
            </p>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="rounded-xl bg-white/5 p-2.5">
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Model</p>
                <p className="text-sm font-semibold">v4.2</p>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Accuracy</p>
                <p className="text-sm font-semibold text-success">{TOP_METRICS.modelAccuracy}%</p>
              </div>
              <div className="rounded-xl bg-white/5 p-2.5">
                <p className="text-[10px] uppercase text-muted-foreground tracking-wider">Latency</p>
                <p className="text-sm font-semibold">182ms</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Active Alerts</h3>
              <span className="text-xs text-muted-foreground">{ALERTS.length} active</span>
            </div>
            <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {ALERTS.map((a) => (
                <div key={a.id} className="rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${severityTone[a.severity]}`}>{a.severity}</span>
                      <span className="text-sm font-medium">{a.type}</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">{a.issued}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">{a.message}</p>
                  <p className="text-[10px] text-muted-foreground/70 mt-1 font-mono">{a.id} · {a.state}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* bottom row */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">30-Day Window</p>
              <h3 className="font-semibold">Rainfall · Actual vs Predicted</h3>
            </div>
            <span className="text-xs text-success">+12.4% vs climatology</span>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RAINFALL_TIMESERIES}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} interval={3} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="actual" stroke="#3B82F6" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="predicted" stroke="#06B6D4" fill="url(#g2)" strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Recent Climate Events</h3>
          <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
            {RECENT_EVENTS.map((e, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="text-[10px] font-mono text-muted-foreground pt-0.5 shrink-0">{e.time}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground truncate">{e.event}</p>
                  <span className="text-[10px] uppercase tracking-wider text-primary">{e.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* system status + datasets */}
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2"><Server className="h-4 w-4 text-secondary" /> Live System Status</h3>
            <span className="text-[10px] uppercase tracking-wider text-success flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" /> All systems streaming
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SYSTEM_STATUS.map((s) => (
              <div key={s.name} className="rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                <p className="text-xs text-muted-foreground">{s.name}</p>
                <div className="flex items-baseline justify-between mt-1">
                  <span className={`text-sm font-semibold ${s.status === "Nominal" ? "text-success" : "text-warning"}`}>{s.status}</span>
                  <span className="font-mono text-xs text-muted-foreground">{s.uptime}%</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                  <div className={`h-full ${s.status === "Nominal" ? "bg-success" : "bg-warning"}`} style={{ width: `${s.uptime}%` }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3 flex items-center gap-2"><Database className="h-4 w-4 text-secondary" /> Latest Datasets</h3>
          <div className="space-y-2.5">
            {DATASETS.map((d) => (
              <div key={d.name} className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{d.name}</p>
                  <p className="text-[10px] text-muted-foreground">{d.size} · {d.updated}</p>
                </div>
                <Satellite className="h-4 w-4 text-muted-foreground shrink-0" />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-semibold mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {[
            { to: "/climate-map", label: "Open Climate Map", icon: Activity },
            { to: "/ai-prediction", label: "View Predictions", icon: Brain },
            { to: "/scenario-simulator", label: "Run Simulation", icon: Sparkles },
            { to: "/reports", label: "Generate Report", icon: Database },
          ].map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="group flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3 hover:bg-white/[0.06] hover:border-primary/30 transition-colors">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/10 grid place-items-center text-primary"><Icon className="h-4 w-4" /></div>
              <span className="text-sm font-medium flex-1">{label}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
