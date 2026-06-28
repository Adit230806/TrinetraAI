import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { IndiaMapClient } from "@/components/india-map-client";
import { INDIAN_STATES, STATE_CLIMATE } from "@/data/climate";
import { useState } from "react";
import { Layers, CalendarDays, MapPin } from "lucide-react";

export const Route = createFileRoute("/_app/climate-map")({
  head: () => ({ meta: [{ title: "Climate Map · TRINETRA AI" }] }),
  component: ClimateMap,
});

const LAYERS = ["Rainfall", "Temperature", "Flood", "Heat", "Drought", "Satellite", "Prediction"] as const;

function ClimateMap() {
  const [layer, setLayer] = useState<(typeof LAYERS)[number]>("Rainfall");
  const [day, setDay] = useState(7);
  const [selected, setSelected] = useState<string>("MH");
  const state = INDIAN_STATES.find((s) => s.code === selected)!;
  const d = STATE_CLIMATE[selected];

  const mapLayer: "rainfall" | "temperature" | "risk" =
    layer === "Temperature" || layer === "Heat" ? "temperature" :
    layer === "Flood" || layer === "Drought" ? "risk" : "rainfall";

  return (
    <div className="grid gap-4 grid-cols-1 xl:grid-cols-4">
      <div className="xl:col-span-3 space-y-4">
        <GlassCard className="!p-0 overflow-hidden">
          <div className="px-5 py-3 border-b border-white/5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Spatial Layer</p>
              <h2 className="font-semibold flex items-center gap-2"><Layers className="h-4 w-4 text-secondary" /> India Climate Surface</h2>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {LAYERS.map((l) => (
                <button
                  key={l}
                  onClick={() => setLayer(l)}
                  className={
                    layer === l
                      ? "rounded-xl bg-primary/15 text-primary px-3 py-1.5 border border-primary/30"
                      : "rounded-xl bg-white/5 text-muted-foreground px-3 py-1.5 border border-transparent hover:text-foreground"
                  }
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[520px] p-3">
            <IndiaMapClient layer={mapLayer} onSelect={setSelected} />
          </div>
          <div className="px-5 py-4 border-t border-white/5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" /> Forecast Timeline
            </div>
            <input type="range" min={0} max={14} value={day} onChange={(e) => setDay(+e.target.value)} className="flex-1 accent-primary" />
            <span className="font-mono text-xs text-foreground w-20 text-right">Day {day === 0 ? "Now" : `+${day}`}</span>
          </div>
        </GlassCard>
      </div>

      <div className="space-y-4">
        <GlassCard>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">Selection</p>
          <h3 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-secondary" /> {state.name}</h3>
          <p className="text-xs text-muted-foreground mt-1">{state.lat.toFixed(2)}°N, {state.lng.toFixed(2)}°E</p>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <Metric label="Rainfall" value={`${d.rainfall} mm`} tone="primary" />
            <Metric label="Temperature" value={`${d.temp}°C`} tone="warning" />
            <Metric label="Health" value={`${d.health}/100`} tone="success" />
            <Metric label="Risk" value={d.risk} tone="danger" />
          </div>

          <div className="mt-4">
            <label className="text-xs text-muted-foreground">State</label>
            <select
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm"
            >
              {INDIAN_STATES.map((s) => <option key={s.code} value={s.code} className="bg-surface">{s.name}</option>)}
            </select>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">AI Forecast</h3>
          <p className="text-sm text-muted-foreground">Next 72h shows <span className="text-foreground">{d.risk}</span> climate posture for {state.name}. Confidence band: 92%.</p>
          <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: "92%" }} />
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold mb-2">Active Alerts · {state.name}</h3>
          <p className="text-sm text-muted-foreground">{d.alerts} advisory{d.alerts === 1 ? "" : "s"} currently posted.</p>
        </GlassCard>
      </div>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone: "primary" | "warning" | "success" | "danger" }) {
  const map = {
    primary: "text-primary",
    warning: "text-warning",
    success: "text-success",
    danger: "text-danger",
  } as const;
  return (
    <div className="rounded-2xl bg-white/[0.04] border border-white/5 p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={`text-lg font-semibold mt-0.5 ${map[tone]}`}>{value}</p>
    </div>
  );
}
