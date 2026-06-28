import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { RAINFALL_TIMESERIES, TEMP_TIMESERIES, SEASONAL_DATA } from "@/data/climate";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";

export const Route = createFileRoute("/_app/analytics")({
  head: () => ({ meta: [{ title: "Analytics · TRINETRA AI" }] }),
  component: Analytics,
});

function Analytics() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
        <GlassCard>
          <h3 className="font-semibold">Rainfall Trends · 30d</h3>
          <div className="h-[260px] mt-3">
            <ResponsiveContainer>
              <AreaChart data={RAINFALL_TIMESERIES}>
                <defs>
                  <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3B82F6" stopOpacity={0.5} /><stop offset="100%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} interval={3} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                <Area dataKey="actual" stroke="#3B82F6" fill="url(#a1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">Temperature Envelope · 30d</h3>
          <div className="h-[260px] mt-3">
            <ResponsiveContainer>
              <LineChart data={TEMP_TIMESERIES}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} interval={3} />
                <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line dataKey="max" stroke="#EF4444" strokeWidth={2} dot={false} />
                <Line dataKey="avg" stroke="#F59E0B" strokeWidth={2} dot={false} />
                <Line dataKey="min" stroke="#06B6D4" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-semibold">Seasonal Analysis · 2026</h3>
        <div className="h-[300px] mt-3">
          <ResponsiveContainer>
            <BarChart data={SEASONAL_DATA}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="season" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="rainfall" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="temperature" fill="#F59E0B" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-4">
        {SEASONAL_DATA.map((s) => (
          <GlassCard key={s.season}>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.season}</p>
            <p className="text-2xl font-bold mt-1">{s.rainfall}<span className="text-sm text-muted-foreground"> mm</span></p>
            <p className={`text-xs mt-1 ${s.anomaly >= 0 ? "text-danger" : "text-success"}`}>
              {s.anomaly >= 0 ? "+" : ""}{s.anomaly}σ anomaly
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
