import { useEffect, useState, type ReactNode } from "react";

/** Render children only on the client (avoids SSR errors for window-dependent libs like Leaflet). */
export function ClientOnly({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}
