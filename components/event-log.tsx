"use client"

import { useState } from "react"

interface LogEvent {
  id: string
  timestamp: string
  type: "info" | "warning" | "success"
  message: string
}

export function EventLog() {
  const [events, setEvents] = useState<LogEvent[]>([
    { id: "1", timestamp: "14:23:15", type: "success", message: "Train-3 arrived at Section A on time" },
    { id: "2", timestamp: "14:22:45", type: "warning", message: "Track segment congestion detected" },
    { id: "3", timestamp: "14:21:30", type: "info", message: "Optimizer recommendation generated" },
    { id: "4", timestamp: "14:20:15", type: "success", message: "Route optimization applied to Train-1" },
    { id: "5", timestamp: "14:19:45", type: "info", message: "System status check completed" },
  ])

  const getEventColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-600"
      case "warning":
        return "text-yellow-600"
      case "info":
        return "text-blue-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="bg-white border-t border-gray-200 p-4 h-32 overflow-y-auto">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">Event Log</h3>
      <div className="space-y-1">
        {events.map((event) => (
          <div key={event.id} className="flex items-center space-x-3 text-xs">
            <span className="text-gray-500 font-mono">{event.timestamp}</span>
            <span className={`font-medium ${getEventColor(event.type)}`}>{event.type.toUpperCase()}</span>
            <span className="text-gray-700">{event.message}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
