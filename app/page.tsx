import { createClient } from "@/lib/supabase/server"
import { Dashboard } from "@/components/dashboard"
import type { Scan } from "@/lib/safesip"

export const dynamic = "force-dynamic"

export default async function Page() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("alcohol_logs") // ✅ ต้องเป็น table นี้
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100)

  if (error) {
    console.log("[SUPABASE ERROR]", error)
  }

  console.log("[SUPABASE DATA]", data)

  return <Dashboard initial={data ?? []} />
}