import { createFileRoute } from "@tanstack/react-router";
import { GlassCard } from "@/components/glass-card";
import { REPORTS_LIST } from "@/data/climate";
import { FileText, Download, FileSpreadsheet, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/reports")({
  head: () => ({ meta: [{ title: "Reports · TRINETRA AI" }] }),
  component: Reports,
});

function Reports() {
  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
      <GlassCard>
        <h3 className="font-semibold">Generate Report</h3>
        <p className="text-xs text-muted-foreground mt-1">Compile a mission report from the current state of the twin.</p>
        <div className="mt-4 space-y-3">
          {[
            { label: "Title", v: "Weekly Climate Posture · Week 26" },
            { label: "Region", v: "All India" },
            { label: "Horizon", v: "7-day forward" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-[10px] uppercase tracking-wider text-muted-foreground">{f.label}</label>
              <input defaultValue={f.v} className="mt-1 w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm" />
            </div>
          ))}
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-2.5 text-sm font-medium">
            <Plus className="h-3.5 w-3.5" /> Compile Report
          </button>
        </div>
      </GlassCard>

      <GlassCard className="lg:col-span-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">Previous Reports</h3>
          <div className="flex gap-2 text-xs">
            <button className="rounded-xl bg-white/5 hover:bg-white/10 px-3 py-1.5 inline-flex items-center gap-1.5"><Download className="h-3.5 w-3.5" /> PDF</button>
            <button className="rounded-xl bg-white/5 hover:bg-white/10 px-3 py-1.5 inline-flex items-center gap-1.5"><FileSpreadsheet className="h-3.5 w-3.5" /> CSV</button>
          </div>
        </div>
        <div className="space-y-2.5">
          {REPORTS_LIST.map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-2xl bg-white/[0.03] border border-white/5 p-3 hover:bg-white/[0.06] transition-colors">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/10 grid place-items-center"><FileText className="h-4.5 w-4.5 text-primary" /></div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{r.title}</p>
                <p className="text-[10px] font-mono text-muted-foreground">{r.id} · {r.date} · {r.pages} pages</p>
              </div>
              <button className="rounded-xl bg-white/5 hover:bg-white/10 p-2"><Download className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
