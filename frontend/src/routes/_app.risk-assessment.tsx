import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { ALERTS, RISK_BREAKDOWN } from "@/data/climate";
import { ShieldAlert, Droplets, Flame } from "lucide-react";
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from "recharts";

export const Route = createFileRoute("/_app/risk-assessment")({
  head: () => ({ meta: [{ title: "Risk Assessment · TRINETRA AI" }] }),
  component: Risk,
});

const sev: Record<string, string> = {
  Low: "text-success bg-success/10",
  Moderate: "text-warning bg-warning/10",
  High: "text-danger bg-danger/10",
  Severe: "text-danger bg-danger/15",
};

function Risk() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {RISK_BREAKDOWN.map((r) => (
          <GlassCard key={r.name}>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{r.name} Risk</p>
            <div className="h-[160px] mt-1">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="65%" outerRadius="100%" data={[{ value: r.value }]} startAngle={210} endAngle={-30}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={20} fill={r.color} background={{ fill: "rgba(255,255,255,0.05)" }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="-mt-20 text-center">
              <p className="text-3xl font-bold" style={{ color: r.color }}>{r.value}</p>
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Severity</p>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold mb-3 flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-danger" /> Emergency Alerts Timeline</h3>
          <div className="relative pl-5 space-y-3 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-px before:bg-white/10">
            {ALERTS.map((a) => (
              <div key={a.id} className="relative">
                <span className="absolute -left-4 top-2 h-2 w-2 rounded-full bg-primary ring-4 ring-primary/20" />
                <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">{a.type} · {a.state}</p>
                    <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${sev[a.severity]}`}>{a.severity}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">{a.message}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono">{a.id} · {a.issued}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-3">Recommendations</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { i: Droplets, t: "Pre-position NDRF assets in Dhubri & Goalpara." },
              { i: Flame, t: "Issue heat advisory for Bikaner, Jodhpur." },
              { i: ShieldAlert, t: "Activate cyclone response cells in Puri." },
              { i: Droplets, t: "Initiate water rationing protocol in 7 Karnataka districts." },
            ].map((r, i) => (
              <li key={i} className="flex items-start gap-2.5 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
                <r.i className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{r.t}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
