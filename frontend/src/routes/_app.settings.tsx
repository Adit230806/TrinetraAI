import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { Bell, Globe, Palette, Ruler, MapPin } from "lucide-react";

export const Route = createFileRoute("/_app/settings")({
  head: () => ({ meta: [{ title: "Settings · TRINETRA AI" }] }),
  component: Settings,
});

function Settings() {
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 max-w-5xl">
      <Card icon={Palette} title="Appearance" desc="Mission control runs dark-only for operational glanceability.">
        <Row label="Theme" value="Dark · Locked" />
        <Row label="Density" value="Comfortable" />
        <Row label="Accent" value="Aurora Blue" />
      </Card>
      <Card icon={Bell} title="Notifications" desc="Routing rules for alert escalations.">
        <Toggle label="Severe alerts (SMS)" on />
        <Toggle label="High alerts (Email)" on />
        <Toggle label="Daily summary (Email)" on />
        <Toggle label="Model drift warnings" />
      </Card>
      <Card icon={Ruler} title="Units" desc="Default measurement system for displayed values.">
        <Row label="Temperature" value="°C" />
        <Row label="Rainfall" value="mm" />
        <Row label="Wind" value="km/h" />
      </Card>
      <Card icon={MapPin} title="Region" desc="Default region of operational focus.">
        <Row label="Country" value="India" />
        <Row label="Region" value="All India" />
        <Row label="Timezone" value="Asia/Kolkata (IST)" />
      </Card>
      <Card icon={Globe} title="Data Sources" desc="Connected operational data streams.">
        <Toggle label="INSAT-3DR" on />
        <Toggle label="MOSDAC Grid" on />
        <Toggle label="IMD Stations" on />
        <Toggle label="ERA5 Reanalysis" />
      </Card>
    </div>
  );
}

function Card({ icon: Icon, title, desc, children }: { icon: typeof Bell; title: string; desc: string; children: React.ReactNode }) {
  return (
    <GlassCard>
      <div className="flex items-center gap-3 mb-3">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/10 grid place-items-center"><Icon className="h-4 w-4 text-primary" /></div>
        <div>
          <h3 className="font-semibold leading-tight">{title}</h3>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      <div className="space-y-2">{children}</div>
    </GlassCard>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={`h-5 w-9 rounded-full relative transition-colors ${on ? "bg-primary" : "bg-white/10"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${on ? "left-4" : "left-0.5"}`} />
      </span>
    </div>
  );
}
