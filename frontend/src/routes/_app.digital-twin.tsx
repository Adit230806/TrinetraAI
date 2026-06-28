import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, GitBranch } from "lucide-react";
import { SEASONAL_DATA } from "@/data/climate";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/_app/digital-twin")({
  head: () => ({ meta: [{ title: "Digital Twin · TRINETRA AI" }] }),
  component: DigitalTwin,
});

const TIMELINE = ["1990", "2000", "2010", "2020", "2026 · Now", "2030", "2040", "2050"];

function DigitalTwin() {
  const [idx, setIdx] = useState(4);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setIdx((i) => (i >= TIMELINE.length - 1 ? 0 : i + 1)), 1200);
    return () => clearInterval(t);
  }, [playing]);

  const era = TIMELINE[idx];
  const phase = idx < 4 ? "past" : idx === 4 ? "present" : "future";
  const tempDelta = (idx - 4) * 0.42;
  const rainDelta = (idx - 4) * -3.2;

  return (
    <div className="space-y-4">
      <GlassCard className="!p-0 overflow-hidden">
        <div className="relative px-6 py-5">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10" />
          <div className="relative flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-secondary">Digital Twin</p>
              <h1 className="text-2xl font-bold tracking-tight mt-1 flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-secondary" /> Climate Playback · {era}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">Continuously synced state vector of India's atmosphere, hydrosphere and land surface.</p>
            </div>
            <span className={`text-xs uppercase tracking-wider px-3 py-1.5 rounded-xl border ${
              phase === "past" ? "bg-secondary/10 text-secondary border-secondary/20" :
              phase === "present" ? "bg-success/10 text-success border-success/20" :
              "bg-warning/10 text-warning border-warning/20"}`}>
              {phase}
            </span>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <GlassCard>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Surface Temperature</p>
          <motion.p key={era + "t"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mt-1">
            {(28.4 + tempDelta).toFixed(2)}°C
          </motion.p>
          <p className={`text-xs mt-1 ${tempDelta >= 0 ? "text-danger" : "text-success"}`}>
            {tempDelta >= 0 ? "+" : ""}{tempDelta.toFixed(2)}°C vs 2026 baseline
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Annual Rainfall</p>
          <motion.p key={era + "r"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mt-1">
            {(1180 + rainDelta * 12).toFixed(0)} mm
          </motion.p>
          <p className={`text-xs mt-1 ${rainDelta >= 0 ? "text-success" : "text-danger"}`}>
            {rainDelta >= 0 ? "+" : ""}{(rainDelta * 12).toFixed(0)} mm vs baseline
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Climate Stress Index</p>
          <motion.p key={era + "s"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mt-1">
            {Math.max(20, Math.min(95, 48 + (idx - 4) * 8))}/100
          </motion.p>
          <p className="text-xs mt-1 text-muted-foreground">Higher = more compound risks</p>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Playback Timeline</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setPlaying((p) => !p)} className="rounded-xl bg-white/5 hover:bg-white/10 p-2">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button onClick={() => { setIdx(4); setPlaying(false); }} className="rounded-xl bg-white/5 hover:bg-white/10 p-2">
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
        <input type="range" min={0} max={TIMELINE.length - 1} value={idx} onChange={(e) => setIdx(+e.target.value)} className="w-full accent-primary" />
        <div className="flex justify-between mt-2 text-[10px] font-mono text-muted-foreground">
          {TIMELINE.map((t, i) => (
            <button key={t} onClick={() => setIdx(i)} className={i === idx ? "text-foreground" : "hover:text-foreground"}>{t}</button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h3 className="font-semibold mb-3">Seasonal Comparison · {era}</h3>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SEASONAL_DATA.map((s) => ({ ...s, rainfall: s.rainfall + rainDelta * 5, temperature: s.temperature + tempDelta }))}>
              <defs>
                <linearGradient id="dt1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="season" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748B" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "rgba(19,28,46,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
              <Area dataKey="rainfall" stroke="#3B82F6" fill="url(#dt1)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
