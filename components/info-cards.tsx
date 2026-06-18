"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatSafeTime, type Scan } from "@/lib/safesip"
import { Car, Clock, Ticket } from "lucide-react"

export function InfoCards({ scan }: { scan: Scan }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SafeDrivingCard scan={scan} />
      <RideCard scan={scan} />
      <CouponCard />
    </div>
  )
}

function SafeDrivingCard({ scan }: { scan: Scan }) {
  const minutes = scan.safe_driving_minutes ?? 0
  const clear = minutes <= 0

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="size-4" />
        Estimated safe driving time
      </div>

      <div className="mt-4 text-3xl font-semibold">
        {formatSafeTime(minutes)}
      </div>

      <p className="mt-2 text-sm text-muted-foreground">
        {clear
          ? "Safe to drive."
          : "Wait until alcohol level decreases."}
      </p>
    </Card>
  )
}

function RideCard({ scan }: { scan: Scan }) {
  const rideRecommended = scan.status === "HIGH" || scan.status === "DANGER"

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Car className="size-4" />
        Ride recommendation
      </div>

      {rideRecommended ? (
        <>
          <div className="mt-4 text-3xl font-semibold text-high">
            Book a ride
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Do not drive. Consider using Grab or another ride service.
          </p>

          <Button
            asChild
            className="mt-4 w-full bg-green-600 text-white hover:bg-green-700"
          >
            <a
              href="https://www.grab.com/transport/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Grab
            </a>
          </Button>
        </>
      ) : (
        <>
          <div className="mt-4 text-3xl font-semibold text-safe">
            Not needed
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            You appear to be within a safer range.
          </p>
        </>
      )}
    </Card>
  )
}

function CouponCard() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Ticket className="size-4" />
        Reward
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Coupon system coming soon.
      </p>
    </Card>
  )
}