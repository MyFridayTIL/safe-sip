"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import type { Scan } from "@/lib/safesip"

export function useScans(initial: Scan[]) {
  const [scans, setScans] = useState<Scan[]>(initial || [])
  const [live, setLive] = useState(false)

  useEffect(() => {
    const supabase = createClient()

    const channel = supabase
      .channel("alcohol-logs-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "alcohol_logs", // ✅ FIX ตรงนี้
        },
        (payload) => {
          const newScan = payload.new as Scan

          setScans((prev) =>
            [newScan, ...prev].slice(0, 100)
          )
        }
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "alcohol_logs", // ✅ FIX ตรงนี้
        },
        (payload) => {
          const updated = payload.new as Scan

          setScans((prev) =>
            prev.map((s) =>
              s.id === updated.id ? updated : s
            )
          )
        }
      )
      .subscribe((status) => {
        setLive(status === "SUBSCRIBED")

        console.log("[SUPABASE REACTIVE STATUS]", status)
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return { scans, live }
}