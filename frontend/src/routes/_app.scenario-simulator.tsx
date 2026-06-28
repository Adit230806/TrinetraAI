import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Droplets, Flame, Wheat, Waves } from "lucide-react";

export const Route = createFileRoute("/_app/scenario-simulator")({
  head: () => ({ meta: [{ title: "Scenario Simulator · TRINETRA AI" }] }),
  component: ScenarioSim,
});

function ScenarioSim() {
  const [tempDelta, setTempDelta] = useState(0);
  const [rainDelta, setRainDelta] = useState(0);
  const [co2, setCo2] = useState(420);
  const [ran, setRan] = useState(false);

  const floodRisk = Math.max(0, Math.min(100, 30 + rainDelta * 1.8 + tempDelta * 4));
  const heatwave = Math.max(0, Math.min(100, 35 + tempDelta * 9));
  const drought = Math.max(0, Math.min(100, 30 - rainDelta * 1.6 + tempDelta * 3));
  const cropStress = Math.max(0, Math.min(100, 25 + tempDelta * 5 - rainDelta * 1.2));
  const water = Math.max(5, Math.min(100, 70 + rainDelta * 1.2 - tempDelta * 4));
  const health = Math.max(10, Math.min(100, 80 - tempDelta * 4 - Math.abs(rainDelta) * 0.5));

  const reset = () => { setTempDelta(0); setRainDelta(0); setCo2(420); setRan(false); };

  return (
    <div className="grid gap-4 grid-cols-1 xl:grid-cols-3">
      <GlassCard className="xl:col-span-1">
        <h3 className="font-semibold">Control Panel</h3>
        <p className="text-xs text-muted-foreground mt-1">Inject perturbations into the climate twin and observe cascading impacts.</p>

        <div className="mt-6 space-y-5">
          <Slider label="Temperature Δ" unit="°C" value={tempDelta} min={-3} max={6} step={0.1} onChange={setTempDelta} tone="warning" />
          <Slider label="Rainfall Δ" unit="%" value={rainDelta} min={-50} max={50} step={1} onChange={setRainDelta} tone="primary" />
          <Slider label="CO₂ Concentration" unit="ppm" value={co2} min={350} max={700} step={1} onChange={setCo2} tone="danger" />
        </div>

        <div className="flex gap-2 mt-6">
          <button onClick={() => setRan(true)} className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-medium hover:opacity-95">
            <Play className="h-3.5 w-3.5" /> Run Simulation
          </button>
          <button onClick={reset} className="rounded-2xl bg-white/5 hover:bg-white/10 px-3 py-2.5">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        {ran && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-xs text-success">
            ● Scenario S-{Math.floor(Math.random() * 900 + 100)} executed in 1.42s
          </motion.p>
        )}
      </GlassCard>

      <div className="xl:col-span-2 space-y-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Result icon={Droplets} label="Flood Risk" value={floodRisk} tone="primary" />
          <Result icon={Flame} label="Heatwave" value={heatwave} tone="warning" />
          <Result icon={Waves} label="Drought" value={drought} tone="danger" />
          <Result icon={Wheat} label="Crop Stress" value={cropStress} tone="warning" />
          <Result icon={Droplets} label="Water Availability" value={water} tone="secondary" />
          <Result icon={Flame} label="Climate Health" value={health} tone="success" />
        </div>

        <GlassCard>
          <h3 className="font-semibold mb-3">Cascading Impact Forecast</h3>
          <div className="space-y-3 text-sm">
            <Impact label="Agricultural Output" delta={-cropStress / 4} />
            <Impact label="Power Demand" delta={heatwave / 3} />
            <Impact label="Water Reservoir Levels" delta={(water - 70)} />
            <Impact label="Vector-borne Disease Risk" delta={(heatwave + floodRisk) / 4} />
            <Impact label="Displacement Pressure" delta={(floodRisk + drought) / 3} />
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Slider({ label, unit, value, min, max, step, onChange, tone }: { label: string; unit: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; tone: "primary" | "warning" | "danger" }) {
  const map = { primary: "accent-primary text-primary", warning: "accent-warning text-warning", danger: "accent-danger text-danger" };
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs text-muted-foreground uppercase tracking-wider">{label}</label>
        <span className={`text-sm font-mono font-semibold ${map[tone].split(" ")[1]}`}>
          {value > 0 ? "+" : ""}{value}{unit}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className={`w-full ${map[tone].split(" ")[0]}`} />
    </div>
  );
}

function Result({ icon: Icon, label, value, tone }: { icon: typeof Droplets; label: string; value: number; tone: "primary" | "warning" | "danger" | "success" | "secondary" }) {
  const toneMap = { primary: "text-primary", warning: "text-warning", danger: "text-danger", success: "text-success", secondary: "text-secondary" };
  const bg = { primary: "from-primary/40", warning: "from-warning/40", danger: "from-danger/40", success: "from-success/40", secondary: "from-secondary/40" };
  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
        <Icon className={`h-4 w-4 ${toneMap[tone]}`} />
      </div>
      <p className="text-3xl font-bold">{value.toFixed(0)}<span className="text-sm text-muted-foreground">/100</span></p>
      <div className="mt-3 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div animate={{ width: `${value}%` }} transition={{ duration: 0.6 }} className={`h-full bg-gradient-to-r ${bg[tone]} to-transparent`} style={{ background: `linear-gradient(90deg, var(--color-${tone}), transparent)` }} />
      </div>
    </GlassCard>
  );
}

function Impact({ label, delta }: { label: string; delta: number }) {
  const pos = delta >= 0;
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/[0.03] border border-white/5 p-3">
      <span>{label}</span>
      <span className={`font-mono text-sm ${pos ? "text-danger" : "text-success"}`}>
        {pos ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}%
      </span>
    </div>
  );
}
