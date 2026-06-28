import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { PREDICTIONS, FORECAST_TIMELINE, TOP_METRICS } from "@/data/climate";
import { Brain, CheckCircle2, TrendingUp } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/_app/ai-prediction")({
  head: () => ({ meta: [{ title: "AI Prediction · TRINETRA AI" }] }),
  component: AIPrediction,
});

const riskTone: Record<string, string> = {
  Low: "text-success",
  Moderate: "text-warning",
  High: "text-danger",
  Severe: "text-danger",
};

function AIPrediction() {
  return (
    <div className="space-y-4">
      <GlassCard className="!p-0 overflow-hidden">
        <div className="relative px-6 py-5">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
          <div className="relative flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-secondary">Predictive Core</p>
              <h1 className="text-2xl font-bold tracking-tight mt-1">TRINETRA-v4.2 Forecast Surface</h1>
              <p className="text-sm text-muted-foreground mt-1">Ensemble of 12 transformer heads · Calibrated against IMD 2014–2025.</p>
            </div>
            <div className="flex gap-2 text-sm">
              <Pill icon={Brain} label="Confidence" value={`${TOP_METRICS.aiConfidence}%`} />
              <Pill icon={CheckCircle2} label="Accuracy" value={`${TOP_METRICS.modelAccuracy}%`} />
              <Pill icon={TrendingUp} label="Drift" value="-0.4σ" />
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {PREDICTIONS.map((p) => (
          <GlassCard key={p.horizon}>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.horizon}</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-bold">{p.rainfall}</span>
              <span className="text-sm text-muted-foreground">mm</span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">Temp ≈ {p.temp}°C</p>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className={`font-medium ${riskTone[p.risk]}`}>● {p.risk}</span>
              <span className="text-muted-foreground">{p.confidence}% conf</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: `${p.confidence}%` }} />
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">14-Day Forecast Timeline</h3>
            <span className="text-xs text-muted-foreground">Rainfall (mm) · Confidence (%)</span>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={FORECAST_TIMELINE}>
                <defs>
                  <linearGradient id="rf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="cf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="rainfall" stroke="#3B82F6" fill="url(#rf)" strokeWidth={2} />
                <Area type="monotone" dataKey="confidence" stroke="#10B981" fill="url(#cf)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Per-Horizon Temperature</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={FORECAST_TIMELINE}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="temp" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Pill({ icon: Icon, label, value }: { icon: typeof Brain; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2 flex items-center gap-2">
      <Icon className="h-4 w-4 text-secondary" />
      <div className="leading-tight">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
