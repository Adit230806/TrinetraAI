import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Globe2, LineChart, Rocket, Satellite, Shield, Sparkles, Cpu } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TRINETRA AI · The Third Eye of Climate Intelligence" },
      { name: "description", content: "AI-powered digital twin of India's climate. Mission control for scientists, researchers and ISRO officials." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* nav */}
      <header className="fixed top-0 inset-x-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Satellite className="h-4.5 w-4.5" />
            </div>
            <span className="font-bold tracking-tight">TRINETRA <span className="text-gradient">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#architecture" className="hover:text-foreground transition-colors">Architecture</a>
            <a href="#tech" className="hover:text-foreground transition-colors">Technology</a>
          </nav>
          <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium hover:opacity-90 transition">
            Launch <Rocket className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 grid-bg">
        {/* animated globe */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4 }}
          className="absolute -z-0 inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="relative h-[640px] w-[640px] max-w-[90vw] max-h-[90vw]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-secondary/20 to-transparent blur-3xl" />
            <div className="absolute inset-12 rounded-full border border-white/10 animate-spin-slow" />
            <div className="absolute inset-24 rounded-full border border-white/10 animate-spin-slow" style={{ animationDuration: "60s", animationDirection: "reverse" }} />
            <div className="absolute inset-36 rounded-full border border-white/5" />
            <div className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle_at_30%_30%,oklch(0.66_0.18_255/0.7),oklch(0.18_0.03_260)_70%)] shadow-[0_0_120px_40px_oklch(0.66_0.18_255/0.25)]" />
            {/* orbital dots */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 h-2 w-2 rounded-full bg-secondary"
                animate={{ rotate: 360 }}
                transition={{ duration: 30 + i * 4, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: `${160 + i * 12}px 0` }}
              />
            ))}
          </div>
        </motion.div>

        <div className="relative z-10 max-w-4xl text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            ISRO-grade Climate Intelligence · v4.2
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]"
          >
            TRINETRA <span className="text-gradient">AI</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-lg md:text-xl text-muted-foreground"
          >
            The Third Eye of Climate Intelligence
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-3 text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto"
          >
            An AI-powered digital twin of India's climate — fusing INSAT swaths, MOSDAC grids and ground stations into a single mission-control surface.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-3 justify-center"
          >
            <Link to="/dashboard" className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium shadow-[0_0_40px_-8px_oklch(0.66_0.18_255/0.6)] hover:shadow-[0_0_60px_-4px_oklch(0.66_0.18_255/0.7)] transition">
              <Rocket className="h-4 w-4" /> Launch Mission
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-2xl glass px-6 py-3 font-medium hover:bg-white/10 transition">
              Explore Dashboard
            </Link>
          </motion.div>
        </div>
      </section>

      {/* features */}
      <section id="features" className="relative px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">Built for climate scientists, not consumers.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: Brain, title: "Predictive AI Core", desc: "Transformer ensemble forecasting rainfall, temperature & extremes up to 14 days with calibrated confidence." },
            { icon: Globe2, title: "Climate Digital Twin", desc: "A continuously synced 3D state of India's atmosphere, hydrosphere and land surface." },
            { icon: LineChart, title: "Scenario Simulator", desc: "Run what-if injections — shift rainfall ±20%, raise SST 2°C — and observe cascading impacts in seconds." },
            { icon: Shield, title: "Risk Intelligence", desc: "Per-district flood, heatwave, drought and cyclone severity gauges with actionable advisories." },
            { icon: Satellite, title: "Satellite Fusion", desc: "Ingests INSAT-3DR, SCATSAT-1, MOSDAC and IMD station data into a unified spatial frame." },
            { icon: Cpu, title: "Mission Control UX", desc: "A cockpit interface designed for command rooms — dense, glanceable, audit-ready." },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="glass rounded-3xl p-6 hover:bg-white/[0.06] transition-colors"
            >
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/10 grid place-items-center text-primary mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold tracking-tight">{title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* how it works */}
      <section id="how" className="relative px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Pipeline</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">From orbit to operations in minutes.</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            { n: "01", t: "Ingest", d: "Satellite swaths, station feeds & reanalysis streams" },
            { n: "02", t: "Fuse", d: "Spatiotemporal alignment into a unified grid" },
            { n: "03", t: "Infer", d: "TRINETRA-v4.2 ensemble produces forecasts + uncertainty" },
            { n: "04", t: "Act", d: "Alerts, twins and simulations delivered to mission control" },
          ].map((s) => (
            <div key={s.n} className="glass rounded-3xl p-6">
              <p className="font-mono text-xs text-secondary">{s.n}</p>
              <p className="font-semibold mt-2">{s.t}</p>
              <p className="text-sm text-muted-foreground mt-1.5">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* architecture */}
      <section id="architecture" className="relative px-6 py-24 max-w-7xl mx-auto">
        <div className="glass-strong rounded-3xl p-10 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-secondary">Architecture</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">A layered, sovereign climate stack.</h2>
            <p className="text-muted-foreground mt-3">TRINETRA AI runs entirely on Indian compute — edge inference at ground stations, ensemble training at NRSC, and a Federated Twin published to authorised mission rooms.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {["Ingestion", "Fusion Grid", "Twin Engine", "AI Core", "Risk Cortex", "Mission UI"].map((l) => (
                <div key={l} className="rounded-2xl bg-white/5 px-3 py-2 text-sm flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-secondary" />
                  {l}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-secondary/10 border border-white/10 p-6 overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="relative h-full flex flex-col justify-between font-mono text-[11px] text-muted-foreground">
              {["INSAT-3DR · MOSDAC · IMD", "→ Unified Grid (0.05°)", "→ Twin State Vector", "→ TRINETRA-v4.2 Ensemble", "→ Risk Cortex", "→ Mission Control"].map((line, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-primary">{">"}</span> {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* tech */}
      <section id="tech" className="relative px-6 py-20 max-w-7xl mx-auto">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">Built on</p>
        <div className="flex flex-wrap justify-center gap-3 text-sm">
          {["React 19", "TypeScript", "TanStack Router", "Tailwind v4", "Framer Motion", "React Leaflet", "Recharts", "Lucide", "Shadcn UI"].map((t) => (
            <span key={t} className="glass rounded-full px-4 py-1.5 text-muted-foreground">{t}</span>
          ))}
        </div>
      </section>

      {/* hackathon */}
      <section className="relative px-6 py-20 max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-10 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary">Hackathon Overview</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-2">Bharatiya Antariksh Hackathon 2026</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            TRINETRA AI was built to answer ISRO's call for a sovereign AI platform that fuses satellite, station and model data into actionable climate intelligence for the Republic.
          </p>
          <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-medium">
            Enter Mission Control <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <footer className="px-6 py-10 border-t border-white/5 text-center text-xs text-muted-foreground">
        © 2026 TRINETRA AI · The Third Eye of Climate Intelligence
      </footer>
    </div>
  );
}
