import { ClientOnly } from "./client-only";
import { IndiaMap } from "./india-map";
import { MapIcon } from "lucide-react";

interface Props {
  layer?: "rainfall" | "temperature" | "risk";
  height?: string;
  onSelect?: (code: string) => void;
}

function MapFallback({ height = "100%" }: { height?: string }) {
  return (
    <div className="h-full w-full rounded-3xl bg-surface/40 grid place-items-center" style={{ height }}>
      <div className="text-center text-muted-foreground text-sm flex items-center gap-2">
        <MapIcon className="h-4 w-4 animate-pulse" />
        Initialising satellite layer…
      </div>
    </div>
  );
}

export function IndiaMapClient(props: Props) {
  return (
    <ClientOnly fallback={<MapFallback height={props.height} />}>
      <IndiaMap {...props} />
    </ClientOnly>
  );
}
