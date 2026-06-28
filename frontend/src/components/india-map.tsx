import { MapContainer, TileLayer, CircleMarker, Tooltip, ZoomControl } from "react-leaflet";
import { INDIAN_STATES, STATE_CLIMATE } from "@/data/climate";
import { useState } from "react";

interface IndiaMapProps {
  layer?: "rainfall" | "temperature" | "risk";
  height?: string;
  onSelect?: (code: string) => void;
}

const riskColor: Record<string, string> = {
  Low: "#10B981",
  Moderate: "#F59E0B",
  High: "#EF4444",
  Severe: "#7C3AED",
};

export function IndiaMap({ layer = "rainfall", height = "100%", onSelect }: IndiaMapProps) {
  const [hover, setHover] = useState<string | null>(null);

  return (
    <div className="relative h-full w-full rounded-3xl overflow-hidden" style={{ height }}>
      <MapContainer
        center={[22.5, 80]}
        zoom={4.6}
        zoomControl={false}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ background: "transparent" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ZoomControl position="bottomright" />

        {INDIAN_STATES.map((s) => {
          const d = STATE_CLIMATE[s.code];
          let radius = 10;
          let color = "#3B82F6";
          if (layer === "rainfall") {
            radius = 6 + d.rainfall / 14;
            color = d.rainfall > 180 ? "#06B6D4" : d.rainfall > 80 ? "#3B82F6" : "#94A3B8";
          } else if (layer === "temperature") {
            radius = 6 + d.temp / 2;
            color = d.temp > 36 ? "#EF4444" : d.temp > 30 ? "#F59E0B" : "#10B981";
          } else {
            radius = 8 + d.alerts * 3;
            color = riskColor[d.risk];
          }
          return (
            <CircleMarker
              key={s.code}
              center={[s.lat, s.lng]}
              radius={radius}
              pathOptions={{
                color,
                fillColor: color,
                fillOpacity: hover === s.code ? 0.85 : 0.55,
                weight: hover === s.code ? 2.5 : 1.5,
              }}
              eventHandlers={{
                mouseover: () => setHover(s.code),
                mouseout: () => setHover(null),
                click: () => onSelect?.(s.code),
              }}
            >
              <Tooltip direction="top" offset={[0, -8]} opacity={1}>
                <div className="text-xs font-medium">
                  <div className="font-bold">{s.name}</div>
                  <div>Rainfall: {d.rainfall}mm</div>
                  <div>Temp: {d.temp}°C</div>
                  <div>Risk: {d.risk}</div>
                </div>
              </Tooltip>
            </CircleMarker>
          );
        })}
      </MapContainer>

      {/* overlay vignette */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10 [box-shadow:inset_0_0_120px_rgba(0,0,0,0.6)]" />
    </div>
  );
}
