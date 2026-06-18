"use client"

import { STATUS_META, type Scan } from "@/lib/safesip"
import { cn } from "@/lib/utils"
import { Activity } from "lucide-react"

export function StatusHero({ scan }: { scan: Scan }) {
  const meta = STATUS_META[scan.status as keyof typeof STATUS_META]

  const bac = scan.bac ?? 0

  // cap meter
  const pct = Math.min((bac / 0.2) * 100, 100)

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-3xl border p-6 sm:p-8",
        meta?.bg,
        meta?.border,
      )}
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        
        {/* LEFT */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="size-4" aria-hidden />
            <span>Latest reading</span>
          </div>

          <div className="flex items-baseline gap-4">
            <span className={cn(
              "text-5xl font-semibold tracking-tight sm:text-6xl",
              meta?.text
            )}>
              {meta?.label ?? "Unknown"}
            </span>
          </div>

          <p className="max-w-sm text-sm text-muted-foreground">
            {meta?.description}
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Blood Alcohol Content (est.)
          </span>

          <span className="font-mono text-4xl font-semibold">
            {bac.toFixed(3)}
            <span className="ml-1 text-base text-muted-foreground">%</span>
          </span>
        </div>
      </div>

      {/* BAC meter */}
      <div className="mt-8">
        <div className="flex justify-between text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>0.00</span>
          <span>Legal 0.08</span>
          <span>0.20+</span>
        </div>

        <div className="relative mt-2 h-2.5 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className={cn("h-full rounded-full transition-all duration-700", meta?.dot)}
            style={{ width: `${pct}%` }}
          />

          {/* legal limit marker */}
          <div
            className="absolute inset-y-0 left-[40%] w-px bg-foreground/40"
          />
        </div>
      </div>
    </section>
  )
}