import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Map as MapIcon,
  Brain,
  GitBranch,
  SlidersHorizontal,
  BarChart3,
  ShieldAlert,
  FileText,
  Settings,
  Info,
  Satellite,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { motion } from "framer-motion";

const NAV = [
  { to: "/dashboard", label: "Mission Control", icon: LayoutDashboard },
  { to: "/climate-map", label: "Climate Map", icon: MapIcon },
  { to: "/ai-prediction", label: "AI Prediction", icon: Brain },
  { to: "/digital-twin", label: "Digital Twin", icon: GitBranch },
  { to: "/scenario-simulator", label: "Scenario Sim", icon: SlidersHorizontal },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/risk-assessment", label: "Risk Assessment", icon: ShieldAlert },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/about", label: "About", icon: Info },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "relative shrink-0 transition-[width] duration-300 ease-out",
        collapsed ? "w-[78px]" : "w-[260px]",
      )}
    >
      <div className="sticky top-0 h-screen p-3">
        <div className="glass-strong h-full rounded-3xl flex flex-col overflow-hidden">
          {/* logo */}
          <div className="flex items-center gap-3 p-4 border-b border-white/5">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary blur-md opacity-60" />
              <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center">
                <Satellite className="h-5 w-5 text-primary-foreground" />
              </div>
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-bold tracking-tight leading-none">TRINETRA <span className="text-gradient">AI</span></p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.18em] mt-1">Mission Control</p>
              </div>
            )}
          </div>

          {/* nav */}
          <nav className="flex-1 overflow-y-auto p-2.5 space-y-1">
            {NAV.map(({ to, label, icon: Icon }) => {
              const active = pathname === to || (to !== "/dashboard" && pathname.startsWith(to));
              return (
                <Link
                  key={to}
                  to={to}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-primary/15 text-foreground"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className={cn("h-4.5 w-4.5 shrink-0", active && "text-primary")} />
                  {!collapsed && <span className="truncate">{label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* footer */}
          <div className="p-3 border-t border-white/5">
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="w-full flex items-center justify-center gap-2 rounded-xl py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            >
              <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
              {!collapsed && "Collapse"}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
