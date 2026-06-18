"use client"

import { Card } from "@/components/ui/card"
import { STATUS_META, type Scan } from "@/lib/safesip"
import {
  ScanLine,
  ShieldAlert,
  AlertTriangle,
  Activity,
} from "lucide-react"

export function AdminStats({ scans }: { scans: Scan[] }) {
  const totalScans = scans.length

  const safe = scans.filter(
    (s) => s.status === "SAFE"
  ).length

  const mild = scans.filter(
    (s) => s.status === "MILD"
  ).length

  const danger = scans.filter(
    (s) => s.status === "HIGH" || s.status === "DANGER"
  ).length

  const riskRate =
    totalScans > 0
      ? ((danger / totalScans) * 100).toFixed(1)
      : "0"

  const stats = [
    {
      label: "Total Scans",
      value: totalScans,
      icon: ScanLine,
      tint: "text-primary",
    },
    {
      label: "Safe",
      value: safe,
      icon: Activity,
      tint: "text-safe",
    },
    {
      label: "Mild",
      value: mild,
      icon: AlertTriangle,
      tint: "text-mild",
    },
    {
      label: "Danger",
      value: danger,
      icon: ShieldAlert,
      tint: "text-danger",
    },
  ]

  const dist = (
    ["SAFE", "MILD", "HIGH", "DANGER"] as const
  ).map((status) => ({
    status,
    count: scans.filter((s) => s.status === status).length,
  }))

  return (
    <section
      aria-label="Admin statistics"
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Admin Overview
        </h2>

        <span className="text-xs text-muted-foreground">
          All-time
        </span>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card
            key={s.label}
            className="gap-0 p-5"
          >
            <s.icon
              className={`size-5 ${s.tint}`}
              aria-hidden
            />

            <div className="mt-3 font-mono text-3xl font-semibold text-foreground">
              {s.value}
            </div>

            <div className="mt-1 text-sm text-muted-foreground">
              {s.label}
            </div>
          </Card>
        ))}
      </div>

      {/* Risk Card */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">
              Risk Tonight
            </div>

            <div className="mt-2 text-4xl font-bold text-danger">
              {riskRate}%
            </div>
          </div>

          <ShieldAlert
            className="size-10 text-danger"
            aria-hidden
          />
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Percentage of scans classified as HIGH or DANGER.
        </p>
      </Card>

      {/* Status Distribution */}
      <Card className="gap-0 p-6">
        <h3 className="text-sm font-medium text-foreground">
          Status Distribution
        </h3>

        <div className="mt-4 flex flex-col gap-3">
          {dist.map(({ status, count }) => {
            const meta = STATUS_META[status]

            const pct =
              totalScans > 0
                ? (count / totalScans) * 100
                : 0

            return (
              <div
                key={status}
                className="flex items-center gap-3"
              >
                <span className="w-16 text-xs font-medium text-muted-foreground">
                  {meta.label}
                </span>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                  <div
                    className={`h-full rounded-full ${meta.dot}`}
                    style={{
                      width: `${pct}%`,
                    }}
                  />
                </div>

                <span className="w-10 text-right font-mono text-xs text-foreground">
                  {count}
                </span>
              </div>
            )
          })}
        </div>
      </Card>
    </section>
  )
}