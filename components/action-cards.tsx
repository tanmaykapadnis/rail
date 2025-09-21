"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Recommendation {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  timestamp: string
}

export function ActionCards() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: "rec-1",
      title: "Optimize Train-2 Route",
      description: "Reroute via Section C to reduce delay by 3 minutes",
      priority: "high",
      timestamp: "14:23:15",
    },
    {
      id: "rec-2",
      title: "Reserve Track Segment",
      description: "Pre-reserve track-3 for incoming Train-4",
      priority: "medium",
      timestamp: "14:22:45",
    },
    {
      id: "rec-3",
      title: "Speed Adjustment",
      description: "Reduce Train-1 speed by 10% to maintain safety margin",
      priority: "low",
      timestamp: "14:21:30",
    },
  ])

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/recommendations")
        if (response.ok) {
          const backendRecs = await response.json()

          // Merge with existing recommendations, avoiding duplicates
          setRecommendations((prev) => {
            const existingIds = prev.map((r) => r.id)
            const newRecs = backendRecs.filter((r: Recommendation) => !existingIds.includes(r.id))
            return [...newRecs, ...prev].slice(0, 5) // Keep max 5 recommendations
          })
        }
      } catch (error) {
        console.log("[v0] Backend not available, using local recommendations")

        if (Math.random() < 0.3) {
          const newRec: Recommendation = {
            id: `rec-${Date.now()}`,
            title: "AI Traffic Optimization",
            description: "Adjust signal timing to improve flow efficiency",
            priority: "medium",
            timestamp: new Date().toLocaleTimeString(),
          }

          setRecommendations((prev) => [newRec, ...prev.slice(0, 4)])
        }
      }
    }

    // Poll every 5 seconds
    const interval = setInterval(fetchRecommendations, 5000)
    fetchRecommendations() // Initial fetch

    return () => clearInterval(interval)
  }, [])

  const handleAction = async (id: string, action: "accept" | "reject") => {
    setRecommendations((prev) => prev.filter((rec) => rec.id !== id))

    try {
      const response = await fetch("http://localhost:3001/api/actions/approve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recommendationId: id,
          action: action,
        }),
      })

      if (response.ok) {
        console.log(`[v0] ${action} recommendation ${id} - sent to backend`)
      }
    } catch (error) {
      console.log(`[v0] Backend not available, ${action} action logged locally for ${id}`)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-300 bg-red-50/80 shadow-lg"
      case "medium":
        return "border-yellow-300 bg-yellow-50/80 shadow-lg"
      case "low":
        return "border-blue-300 bg-blue-50/80 shadow-lg"
      default:
        return "border-gray-300 bg-gray-50/80 shadow-lg"
    }
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-gray-900 tracking-tight">AI Recommendations</h3>
      {recommendations.map((rec) => (
        <Card key={rec.id} className={`${getPriorityColor(rec.priority)} backdrop-blur-sm`}>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold text-gray-900">{rec.title}</CardTitle>
              <span className="text-xs font-mono font-medium text-gray-600 bg-white/60 px-2 py-1 rounded">
                {rec.timestamp}
              </span>
            </div>
            <CardDescription className="text-sm font-medium text-gray-700 leading-relaxed">
              {rec.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex space-x-3">
              <Button
                size="sm"
                className="action-button-accept px-6 py-2 text-sm font-semibold"
                onClick={() => handleAction(rec.id, "accept")}
              >
                ✓ Accept
              </Button>
              <Button
                size="sm"
                className="action-button-reject px-6 py-2 text-sm font-semibold"
                onClick={() => handleAction(rec.id, "reject")}
              >
                ✗ Reject
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
