"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"

export function OptimizerControl() {
  const [safetyMargin, setSafetyMargin] = useState([75])
  const [isRunning, setIsRunning] = useState(false)

  const handleRunOptimizer = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      console.log(`Optimizer run with safety margin: ${safetyMargin[0]}%`)
    }, 3000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">Optimizer Control</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-xs text-gray-600 mb-2 block">Safety Margin: {safetyMargin[0]}%</label>
          <Slider value={safetyMargin} onValueChange={setSafetyMargin} max={100} min={50} step={5} className="w-full" />
        </div>
        <Button className="w-full bg-purple-700 hover:bg-purple-800" onClick={handleRunOptimizer} disabled={isRunning}>
          {isRunning ? "Running..." : "Run Optimizer"}
        </Button>
      </CardContent>
    </Card>
  )
}
