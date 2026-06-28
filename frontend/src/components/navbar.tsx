import { Bell, Search, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
  const date = new Date().toLocaleString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header className="sticky top-0 z-30 px-3 pt-3">
      <div className="glass-strong rounded-3xl px-4 py-2.5 flex items-center gap-4">
        {/* status */}
        <div className="hidden md:flex items-center gap-2 pr-4 border-r border-white/5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          <span className="text-xs text-muted-foreground uppercase tracking-[0.18em]">Live · INSAT-3DR</span>
        </div>

        {/* search */}
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search states, districts, datasets, alerts…"
            className="w-full bg-white/5 border border-white/5 rounded-2xl pl-9 pr-3 py-2 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/40 focus:bg-white/10 transition-colors"
          />
        </div>

        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-secondary" />
          Region: <span className="text-foreground font-medium">All India</span>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5 text-primary" />
          <span className="font-mono">{date} IST</span>
        </div>

        <motion.button whileTap={{ scale: 0.92 }} className="relative h-9 w-9 rounded-2xl bg-white/5 hover:bg-white/10 grid place-items-center transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
        </motion.button>

        <div className="flex items-center gap-2 pl-3 border-l border-white/5">
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-primary to-secondary grid place-items-center text-xs font-bold">
            VS
          </div>
          <div className="hidden md:block leading-tight">
            <p className="text-xs font-semibold">Dr. V. Sharma</p>
            <p className="text-[10px] text-muted-foreground">ISRO · Climate Cell</p>
          </div>
        </div>
      </div>
    </header>
  );
}
