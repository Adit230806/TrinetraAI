import { GlassCard } from "./glass-card";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { type LucideIcon, TrendingDown, TrendingUp } from "lucide-react";

function AnimatedNumber({ value, decimals = 1 }: { value: number; decimals?: number }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => v.toFixed(decimals));
  useEffect(() => {
    const c = animate(mv, value, { duration: 1.1, ease: "easeOut" });
    return c.stop;
  }, [value, mv]);
  return <motion.span>{rounded}</motion.span>;
}

interface StatCardProps {
  label: string;
  value: number;
  unit?: string;
  decimals?: number;
  trend?: number;
  icon: LucideIcon;
  tone?: "primary" | "secondary" | "success" | "warning" | "danger";
  hint?: ReactNode;
}

const toneMap = {
  primary: "from-primary/30 to-primary/0 text-primary",
  secondary: "from-secondary/30 to-secondary/0 text-secondary",
  success: "from-success/30 to-success/0 text-success",
  warning: "from-warning/30 to-warning/0 text-warning",
  danger: "from-danger/30 to-danger/0 text-danger",
};

export function StatCard({ label, value, unit, decimals = 1, trend, icon: Icon, tone = "primary", hint }: StatCardProps) {
  const TrendIcon = (trend ?? 0) >= 0 ? TrendingUp : TrendingDown;
  return (
    <GlassCard className="overflow-hidden group">
      <div className={cn("absolute -top-12 -right-12 h-40 w-40 rounded-full blur-3xl opacity-60 bg-gradient-to-br", toneMap[tone])} />
      <div className="relative flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight">
              <AnimatedNumber value={value} decimals={decimals} />
            </span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
          {trend !== undefined && (
            <div className={cn("flex items-center gap-1 text-xs", trend >= 0 ? "text-success" : "text-danger")}>
              <TrendIcon className="h-3.5 w-3.5" />
              <span>{trend >= 0 ? "+" : ""}{trend}%</span>
              <span className="text-muted-foreground">vs last cycle</span>
            </div>
          )}
          {hint && <p className="text-xs text-muted-foreground pt-1">{hint}</p>}
        </div>
        <div className={cn("rounded-2xl p-2.5 bg-gradient-to-br border border-white/10", toneMap[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  );
}
