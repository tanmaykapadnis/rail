"use client"

import { TopBar } from "@/components/top-bar"
import { Sidebar } from "@/components/sidebar"
import { MapView } from "@/components/map-view"
import { ActionCards } from "@/components/action-cards"
import { EventLog } from "@/components/event-log"
import { KpiBar } from "@/components/kpi-bar"
import { OptimizerControl } from "@/components/optimizer-control"
import { WhatIfSimulator } from "@/components/what-if-simulator"

interface DashboardProps {
  userRole: string
}

export function Dashboard({ userRole }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <TopBar userRole={userRole} />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <KpiBar />
          <div className="flex-1 flex gap-4 p-4">
            <div className="flex-1 flex flex-col gap-4">
              <MapView />
              <WhatIfSimulator />
            </div>
            <div className="w-80 flex flex-col gap-4">
              <ActionCards />
              <OptimizerControl />
            </div>
          </div>
          <EventLog />
        </div>
      </div>
    </div>
  )
}
