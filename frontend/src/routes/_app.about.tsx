import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { Satellite, Cpu, Database, Globe, Shield } from "lucide-react";

export const Route = createFileRoute("/_app/about")({
  head: () => ({ meta: [{ title: "About · TRINETRA AI" }] }),
  component: About,
});

const TEAM = [
  { name: "Dr. V. Sharma", role: "Mission Lead · ISRO" },
  { name: "A. Iyer", role: "ML Architect" },
  { name: "P. Banerjee", role: "Geospatial Lead" },
  { name: "R. Chauhan", role: "Frontend · Mission UX" },
  { name: "S. Mehta", role: "Data Engineering" },
  { name: "K. Reddy", role: "Climate Science" },
];

const STACK = ["React 19", "TypeScript", "TanStack Router", "Tailwind v4", "Framer Motion", "React Leaflet", "Recharts", "Lucide", "Shadcn UI"];

function About() {
  return (
    <div className="space-y-4 max-w-6xl">
      <GlassCard className="!p-0 overflow-hidden">
        <div className="relative px-6 py-8">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-secondary/10" />
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.22em] text-secondary">Project</p>
            <h1 className="text-3xl font-bold tracking-tight mt-1">TRINETRA AI</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">An AI-powered digital twin of India's climate — built to give scientists, researchers and ISRO officials a single mission-control surface for the country's atmospheric posture.</p>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <GlassCard>
          <h3 className="font-semibold flex items-center gap-2"><Globe className="h-4 w-4 text-secondary" /> Architecture</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground font-mono">
            {["INSAT-3DR · MOSDAC · IMD ingest", "→ Spatiotemporal fusion (0.05° grid)", "→ Twin state vector", "→ TRINETRA-v4.2 ensemble", "→ Risk cortex", "→ Mission UI"].map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold flex items-center gap-2"><Cpu className="h-4 w-4 text-secondary" /> Technology Stack</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {STACK.map((s) => <span key={s} className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs">{s}</span>)}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold flex items-center gap-2"><Database className="h-4 w-4 text-secondary" /> Data Sources</h3>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {["INSAT-3DR", "SCATSAT-1", "MOSDAC", "IMD Stations", "ERA5 Reanalysis", "Bhuvan Hydromet"].map((d) => (
              <div key={d} className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex items-center gap-2">
                <Satellite className="h-3.5 w-3.5 text-secondary" /> {d}
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold flex items-center gap-2"><Shield className="h-4 w-4 text-secondary" /> Hackathon</h3>
          <p className="text-sm text-muted-foreground mt-2">Bharatiya Antariksh Hackathon · 2026</p>
          <p className="text-xs text-muted-foreground/80 mt-2">Theme: Sovereign AI for Climate Resilience</p>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="font-semibold mb-3">Team</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {TEAM.map((t) => (
            <div key={t.name} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center text-xs font-bold">{t.name.split(" ").map((n) => n[0]).join("")}</div>
              <div className="min-w-0">
                <p className="font-medium text-sm truncate">{t.name}</p>
                <p className="text-[10px] text-muted-foreground truncate">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
