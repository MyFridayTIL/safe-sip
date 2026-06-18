export type ScanStatus = "SAFE" | "MILD" | "HIGH" | "DANGER"

export type Scan = {
  id: number
  created_at: string

  mq3_value: number
  bac: number

  status: string

  safe_driving_minutes: number
}

type StatusMeta = {
  label: string
  description: string
  text: string
  bg: string
  border: string
  dot: string
  ring: string
}

export const STATUS_META: Record<ScanStatus, StatusMeta> = {
  SAFE: {
    label: "Safe",
    description: "Good to go — below the legal limit.",
    text: "text-safe",
    bg: "bg-safe/10",
    border: "border-safe/30",
    dot: "bg-safe",
    ring: "ring-safe/40",
  },
  MILD: {
    label: "Mild",
    description: "Slightly impaired — take it slow.",
    text: "text-mild",
    bg: "bg-mild/10",
    border: "border-mild/30",
    dot: "bg-mild",
    ring: "ring-mild/40",
  },
  HIGH: {
    label: "High",
    description: "Over the limit — do not drive.",
    text: "text-high",
    bg: "bg-high/10",
    border: "border-high/30",
    dot: "bg-high",
    ring: "ring-high/40",
  },
  DANGER: {
    label: "Danger",
    description: "Severely impaired — arrange a ride now.",
    text: "text-danger",
    bg: "bg-danger/10",
    border: "border-danger/30",
    dot: "bg-danger",
    ring: "ring-danger/40",
  },
}

// ===== helpers =====

export function formatSafeTime(minutes: number): string {
  if (minutes <= 0) return "Clear now"
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m} min`
  if (m === 0) return `${h} hr`
  return `${h} hr ${m} min`
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

// ===== OPTIONAL (แนะนำมาก) =====
// กัน data จาก ESP32 ไม่มี bac

