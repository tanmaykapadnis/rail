"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { PlayIcon, StampIcon as StopIcon, RefreshCwIcon } from "lucide-react"

interface Scenario {
  id: string
  name: string
  description: string
  impact: "low" | "medium" | "high"
  affectedTrains: string[]
  estimatedDelay: number
}

export function WhatIfSimulator() {
  const [selectedScenario, setSelectedScenario] = useState<string>("")
  const [isSimulating, setIsSimulating] = useState(false)
  const [simulationResults, setSimulationResults] = useState<any>(null)

  const scenarios: Scenario[] = [
    {
      id: "track-maintenance",
      name: "Track Maintenance - SBC-MYS Section",
      description: "Scheduled maintenance on KSR Bengaluru to Mysuru section for 2 hours",
      impact: "high",
      affectedTrains: ["16558", "56264"],
      estimatedDelay: 45,
    },
    {
      id: "signal-failure",
      name: "Signal Failure - Ramanagara Junction",
      description: "Signal system failure at Ramanagara junction affecting multiple routes",
      impact: "medium",
      affectedTrains: ["16558", "22617"],
      estimatedDelay: 25,
    },
    {
      id: "weather-delay",
      name: "Heavy Rain - Bangalore Division",
      description: "Heavy rainfall causing speed restrictions across all sections",
      impact: "medium",
      affectedTrains: ["16511", "22617", "16558", "56264"],
      estimatedDelay: 30,
    },
    {
      id: "emergency-stop",
      name: "Emergency Stop - KANNUR EXPRESS",
      description: "Emergency brake application on 16511 KANNUR EXPRESS",
      impact: "low",
      affectedTrains: ["16511"],
      estimatedDelay: 15,
    },
  ]

  const runSimulation = () => {
    if (!selectedScenario) return

    setIsSimulating(true)

    // Simulate processing time
    setTimeout(() => {
      const scenario = scenarios.find((s) => s.id === selectedScenario)
      if (scenario) {
        setSimulationResults({
          scenario: scenario.name,
          totalDelay: scenario.estimatedDelay,
          affectedTrains: scenario.affectedTrains.length,
          alternativeRoutes: Math.floor(Math.random() * 3) + 1,
          costImpact: `₹${(scenario.estimatedDelay * 1000 * scenario.affectedTrains.length).toLocaleString()}`,
          recommendations: [
            "Reroute affected trains via alternate sections",
            "Implement speed restrictions on parallel tracks",
            "Coordinate with station masters for platform management",
            "Issue passenger announcements and updates",
          ],
        })
      }
      setIsSimulating(false)
    }, 2000)
  }

  const resetSimulation = () => {
    setSimulationResults(null)
    setSelectedScenario("")
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-foreground">What-If Scenario Simulator</h3>
        <Badge variant="outline" className="text-primary border-primary/30">
          AI Powered
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Selection */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Select Scenario</label>
            <Select value={selectedScenario} onValueChange={setSelectedScenario}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue placeholder="Choose a scenario to simulate..." />
              </SelectTrigger>
              <SelectContent>
                {scenarios.map((scenario) => (
                  <SelectItem key={scenario.id} value={scenario.id}>
                    <div className="flex items-center gap-2">
                      <Badge className={getImpactColor(scenario.impact)}>{scenario.impact}</Badge>
                      {scenario.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedScenario && (
            <div className="bg-secondary/50 rounded-lg p-4 border border-border">
              {(() => {
                const scenario = scenarios.find((s) => s.id === selectedScenario)
                return scenario ? (
                  <div className="space-y-2">
                    <h4 className="font-medium text-foreground">{scenario.name}</h4>
                    <p className="text-sm text-muted-foreground">{scenario.description}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-muted-foreground">
                        Affected Trains:{" "}
                        <span className="text-foreground font-mono">{scenario.affectedTrains.join(", ")}</span>
                      </span>
                      <Badge className={getImpactColor(scenario.impact)}>{scenario.impact} impact</Badge>
                    </div>
                  </div>
                ) : null
              })()}
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={runSimulation} disabled={!selectedScenario || isSimulating} className="flex-1">
              {isSimulating ? (
                <>
                  <RefreshCwIcon className="w-4 h-4 mr-2 animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <PlayIcon className="w-4 h-4 mr-2" />
                  Run Simulation
                </>
              )}
            </Button>
            <Button variant="outline" onClick={resetSimulation}>
              <StopIcon className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {simulationResults ? (
            <div className="bg-secondary/30 rounded-lg p-4 border border-border">
              <h4 className="font-medium text-foreground mb-4">Simulation Results</h4>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-card/50 rounded p-3 border border-border">
                  <div className="text-2xl font-bold text-primary">{simulationResults.totalDelay}min</div>
                  <div className="text-xs text-muted-foreground">Estimated Delay</div>
                </div>
                <div className="bg-card/50 rounded p-3 border border-border">
                  <div className="text-2xl font-bold text-primary">{simulationResults.affectedTrains}</div>
                  <div className="text-xs text-muted-foreground">Affected Trains</div>
                </div>
                <div className="bg-card/50 rounded p-3 border border-border">
                  <div className="text-2xl font-bold text-primary">{simulationResults.alternativeRoutes}</div>
                  <div className="text-xs text-muted-foreground">Alt. Routes</div>
                </div>
                <div className="bg-card/50 rounded p-3 border border-border">
                  <div className="text-lg font-bold text-primary">{simulationResults.costImpact}</div>
                  <div className="text-xs text-muted-foreground">Cost Impact</div>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-foreground mb-2">AI Recommendations</h5>
                <ul className="space-y-1">
                  {simulationResults.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-secondary/20 rounded-lg p-8 border border-dashed border-border text-center">
              <div className="text-muted-foreground">Select a scenario and run simulation to see results</div>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
