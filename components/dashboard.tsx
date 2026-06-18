"use client"

import { useScans } from "@/lib/use-scans"
import type { Scan } from "@/lib/safesip"
import { StatusHero } from "@/components/status-hero"
import { InfoCards } from "@/components/info-cards"
import { ActivityFeed } from "@/components/activity-feed"
import { AdminStats } from "@/components/admin-stats"
import { cn } from "@/lib/utils"

export function Dashboard({ initial }: { initial: Scan[] }) {
  const { scans = [], live } = useScans(initial ?? [])

  // ===== SAFE latest (กัน undefined crash) =====
  const latest = scans.length > 0 ? scans[0] : null

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-10">

      {/* ===== HEADER ===== */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <span className="text-sm font-bold">SS</span>
          </div>

          <div>
            <div className="text-base font-semibold tracking-tight">
              SafeSip
            </div>
            <div className="text-xs text-muted-foreground">
              Alcohol monitoring system
            </div>
          </div>
        </div>

        {/* LIVE STATUS */}
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium",
            live
              ? "border-green-400/30 bg-green-400/10 text-green-500"
              : "border-border bg-secondary text-muted-foreground"
          )}
        >
          <span className="relative flex size-2">
            {live && (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />
            )}
            <span
              className={cn(
                "relative inline-flex size-2 rounded-full",
                live ? "bg-green-500" : "bg-muted-foreground"
              )}
            />
          </span>

          {live ? "Live" : "Connecting"}
        </div>
      </header>

      {/* ===== MAIN ===== */}
      <main className="flex flex-col gap-10">

        {/* latest scan */}
        {latest ? (
          <div className="flex flex-col gap-4">
            <StatusHero scan={latest} />
            <InfoCards scan={latest} />
          </div>
        ) : (
          <div className="rounded-xl border p-4 text-sm text-muted-foreground">
            Waiting for the first scan...
          </div>
        )}

        {/* feeds */}
        <div className="grid gap-6 lg:grid-cols-2">
          <ActivityFeed scans={scans} />
          <AdminStats scans={scans} />
        </div>

      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t pt-6 text-center text-xs text-muted-foreground">
        SafeSip · Drink responsibly. Data is for monitoring only.
      </footer>

    </div>
  )
}