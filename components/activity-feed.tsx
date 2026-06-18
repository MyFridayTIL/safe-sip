"use client"

import { Card } from "@/components/ui/card"
import { STATUS_META, relativeTime, type Scan } from "@/lib/safesip"
import { cn } from "@/lib/utils"

export function ActivityFeed({ scans }: { scans: Scan[] }) {
  const safeScans = Array.isArray(scans) ? scans : []

  return (
    <section aria-label="Recent scans" className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        Recent activity
      </h2>

      <Card className="gap-0 divide-y divide-border p-0">
        {safeScans.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">
            No scans yet.
          </p>
        ) : (
          safeScans.slice(0, 8).map((scan) => {
            const key = (scan.status || "SAFE").toUpperCase()

            const meta =
              STATUS_META[key as keyof typeof STATUS_META] ??
              STATUS_META.SAFE

            return (
              <div
                key={scan.id}
                className="flex items-center gap-4 px-5 py-3.5"
              >
                <span
                  className={cn(
                    "size-2.5 shrink-0 rounded-full",
                    meta.dot
                  )}
                  aria-hidden
                />

                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-foreground">
                    {scan.status}
                  </div>

                  <div className="truncate text-xs text-muted-foreground">
                    SafeSip · {relativeTime(scan.created_at)}
                  </div>
                </div>

                <span className="font-mono text-xs text-muted-foreground">
                  {scan.bac?.toFixed(3) ?? "0.000"}
                </span>

                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-xs font-medium",
                    meta.bg,
                    meta.text
                  )}
                >
                  {meta.label}
                </span>
              </div>
            )
          })
        )}
      </Card>
    </section>
  )
}