"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

interface Train {
  id: string
  name: string
  number: string
  x: number
  y: number
  status: "moving" | "stopped" | "delayed"
  speed: number
  sectionId: string
  route: string
  destination: string
}

interface TrackSegment {
  id: string
  name: string
  x1: number
  y1: number
  x2: number
  y2: number
  occupancy: "clear" | "occupied" | "reserved"
  junction: string
}

export function MapView() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [trains, setTrains] = useState<Train[]>([
    {
      id: "train-16511",
      name: "KANNUR EXPRESS",
      number: "16511",
      x: 120,
      y: 180,
      status: "moving",
      speed: 85,
      sectionId: "SBC-KGI",
      route: "KSR Bengaluru - Kannur",
      destination: "Kannur",
    },
    {
      id: "train-22617",
      name: "TIRUPATI SMVB SF EXP",
      number: "22617",
      x: 350,
      y: 120,
      status: "stopped",
      speed: 0,
      sectionId: "SBC-BWT",
      route: "KSR Bengaluru - Tirupati",
      destination: "Tirupati",
    },
    {
      id: "train-16558",
      name: "RAJYA RANI SF EXP",
      number: "16558",
      x: 480,
      y: 200,
      status: "moving",
      speed: 110,
      sectionId: "SBC-MYS",
      route: "KSR Bengaluru - Mysuru",
      destination: "Mysuru Jn",
    },
    {
      id: "train-56264",
      name: "MYSORE PASSENGER",
      number: "56264",
      x: 250,
      y: 250,
      status: "delayed",
      speed: 45,
      sectionId: "BNC-MYS",
      route: "Bengaluru Cantt - Mysuru",
      destination: "Mysuru Jn",
    },
  ])

  const trackSegments: TrackSegment[] = [
    {
      id: "sbc-main",
      name: "KSR Bengaluru Main",
      x1: 100,
      y1: 160,
      x2: 200,
      y2: 160,
      occupancy: "occupied",
      junction: "KSR Bengaluru",
    },
    {
      id: "sbc-north",
      name: "SBC North Line",
      x1: 200,
      y1: 160,
      x2: 300,
      y2: 100,
      occupancy: "reserved",
      junction: "Yelahanka",
    },
    {
      id: "sbc-east",
      name: "SBC East Line",
      x1: 200,
      y1: 160,
      x2: 350,
      y2: 140,
      occupancy: "clear",
      junction: "Whitefield",
    },
    {
      id: "sbc-south",
      name: "SBC South Line",
      x1: 200,
      y1: 160,
      x2: 300,
      y2: 220,
      occupancy: "occupied",
      junction: "Ramanagara",
    },
    {
      id: "bnc-main",
      name: "Bengaluru Cantt Main",
      x1: 80,
      y1: 240,
      x2: 200,
      y2: 240,
      occupancy: "clear",
      junction: "Bengaluru Cantt",
    },
    {
      id: "bnc-mys",
      name: "BNC-MYS Section",
      x1: 200,
      y1: 240,
      x2: 400,
      y2: 260,
      occupancy: "occupied",
      junction: "Mandya",
    },
    {
      id: "connecting-1",
      name: "Junction Connector",
      x1: 200,
      y1: 160,
      x2: 200,
      y2: 240,
      occupancy: "clear",
      junction: "City Junction",
    },
    {
      id: "east-branch",
      name: "Eastern Branch",
      x1: 350,
      y1: 140,
      x2: 480,
      y2: 180,
      occupancy: "reserved",
      junction: "Hosur Road",
    },
    {
      id: "north-branch",
      name: "Northern Branch",
      x1: 300,
      y1: 100,
      x2: 450,
      y2: 80,
      occupancy: "clear",
      junction: "Devanahalli",
    },
    {
      id: "south-branch",
      name: "Southern Branch",
      x1: 300,
      y1: 220,
      x2: 450,
      y2: 240,
      occupancy: "occupied",
      junction: "Electronic City",
    },
    {
      id: "cross-connect",
      name: "Cross Connection",
      x1: 350,
      y1: 140,
      x2: 400,
      y2: 260,
      occupancy: "clear",
      junction: "Interchange",
    },
  ]

  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null)

  useEffect(() => {
    const fetchTrainData = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/trains")
        if (response.ok) {
          const backendTrains = await response.json()

          // Update train positions based on backend data
          setTrains((prev) =>
            prev.map((train) => {
              const backendTrain = backendTrains.find((t: any) => t.id === train.id)
              if (backendTrain) {
                return {
                  ...train,
                  x: train.status === "moving" ? train.x + Math.random() * 10 - 5 : train.x,
                  y: train.status === "moving" ? train.y + Math.random() * 6 - 3 : train.y,
                  status: backendTrain.status,
                  speed: backendTrain.speed,
                  sectionId: backendTrain.sectionId,
                  route: backendTrain.route,
                  destination: backendTrain.destination,
                }
              }
              return train
            }),
          )
        }
      } catch (error) {
        console.log("[v0] Backend not available, using local simulation")
        // Fallback to local updates when backend is not available
        setTrains((prev) =>
          prev.map((train) => ({
            ...train,
            x: train.status === "moving" ? train.x + Math.random() * 10 - 5 : train.x,
            y: train.status === "moving" ? train.y + Math.random() * 6 - 3 : train.y,
          })),
        )
      }
    }

    // Poll every 3 seconds
    const interval = setInterval(fetchTrainData, 3000)
    fetchTrainData() // Initial fetch

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    trackSegments.forEach((segment) => {
      ctx.beginPath()
      ctx.moveTo(segment.x1, segment.y1)
      ctx.lineTo(segment.x2, segment.y2)

      const colors = {
        occupied: "#ea4335", // Google red
        reserved: "#fbbc04", // Google yellow
        clear: "#34a853", // Google green
      }

      ctx.strokeStyle = "#e8eaed"
      ctx.lineWidth = 8
      ctx.stroke()

      ctx.strokeStyle = colors[segment.occupancy]
      ctx.lineWidth = 4
      ctx.stroke()

      ctx.fillStyle = "#202124"
      ctx.font = "11px 'Google Sans', 'Inter', sans-serif"
      ctx.textAlign = "center"
      const textWidth = ctx.measureText(segment.junction).width

      ctx.fillStyle = "rgba(255, 255, 255, 0.9)"
      ctx.fillRect(segment.x1 - textWidth / 2 - 4, segment.y1 - 20, textWidth + 8, 16)
      ctx.strokeStyle = "rgba(218, 220, 224, 0.8)"
      ctx.lineWidth = 1
      ctx.strokeRect(segment.x1 - textWidth / 2 - 4, segment.y1 - 20, textWidth + 8, 16)

      ctx.fillStyle = "#202124"
      ctx.fillText(segment.junction, segment.x1, segment.y1 - 8)
    })

    trains.forEach((train) => {
      ctx.beginPath()
      ctx.arc(train.x + 1, train.y + 1, 12, 0, 2 * Math.PI)
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)"
      ctx.fill()

      ctx.beginPath()
      ctx.arc(train.x, train.y, 12, 0, 2 * Math.PI)

      const statusColors = {
        moving: "#1a73e8", // Google blue
        stopped: "#5f6368", // Google gray
        delayed: "#ea4335", // Google red
      }

      ctx.fillStyle = statusColors[train.status]
      ctx.fill()

      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = "#ffffff"
      ctx.font = "12px 'Material Icons'"
      ctx.textAlign = "center"
      ctx.fillText("🚂", train.x, train.y + 4)

      if (selectedTrain?.id === train.id) {
        ctx.fillStyle = "#202124"
        ctx.font = "10px 'Google Sans', 'Inter', sans-serif"

        const nameWidth = ctx.measureText(train.name).width
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)"
        ctx.fillRect(train.x - nameWidth / 2 - 4, train.y - 30, nameWidth + 8, 14)
        ctx.strokeStyle = "rgba(218, 220, 224, 0.8)"
        ctx.lineWidth = 1
        ctx.strokeRect(train.x - nameWidth / 2 - 4, train.y - 30, nameWidth + 8, 14)

        ctx.fillStyle = "#202124"
        ctx.fillText(train.name, train.x, train.y - 20)

        if (train.status === "moving") {
          const speedText = `${train.speed} km/h`
          const speedWidth = ctx.measureText(speedText).width
          ctx.fillStyle = "rgba(255, 255, 255, 0.95)"
          ctx.fillRect(train.x - speedWidth / 2 - 4, train.y + 18, speedWidth + 8, 14)
          ctx.strokeStyle = "#34a853"
          ctx.lineWidth = 1
          ctx.strokeRect(train.x - speedWidth / 2 - 4, train.y + 18, speedWidth + 8, 14)

          ctx.fillStyle = "#34a853"
          ctx.fillText(speedText, train.x, train.y + 28)
        }
      }
    })

    ctx.textAlign = "start"
  }, [trains, selectedTrain])

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Check if click is near any train
    const clickedTrain = trains.find((train) => {
      const distance = Math.sqrt((x - train.x) ** 2 + (y - train.y) ** 2)
      return distance <= 15
    })

    setSelectedTrain(clickedTrain || null)
  }

  return (
    <Card className="bangalore-division p-6 h-full chart-glow">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-gray-900">Bangalore Division - Live Track Status</h3>
          <p className="text-sm text-gray-600 mt-1">Real-time Railway Network Monitoring System</p>
        </div>
        <div className="flex gap-3">
          <div className="text-xs font-medium bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
            South Western Railway Zone
          </div>
          <div className="text-xs font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-200">
            Division: BNC
          </div>
        </div>
      </div>

      <div className="flex gap-6 h-[calc(100%-100px)]">
        <div className="flex-1">
          <canvas
            ref={canvasRef}
            width={600}
            height={320}
            className="border border-gray-300 rounded-lg bg-white cursor-pointer shadow-sm hover:shadow-md transition-shadow"
            onClick={handleCanvasClick}
          />

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 text-sm">Track Status</h4>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Clear</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Reserved</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Occupied</span>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900 text-sm">Train Status</h4>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Moving</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Stopped</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Delayed</span>
              </div>
            </div>
          </div>
        </div>

        {selectedTrain && (
          <div className="w-64 bg-white rounded-lg p-4 border border-gray-300 shadow-sm">
            <h4 className="font-medium text-gray-900 mb-3 border-b border-gray-200 pb-2">Train Details</h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Number:</span>
                <span className="font-mono font-medium text-gray-900">{selectedTrain.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium text-gray-900 text-right text-xs">{selectedTrain.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span
                  className={`font-medium capitalize px-2 py-1 rounded text-xs ${
                    selectedTrain.status === "moving"
                      ? "bg-blue-100 text-blue-800"
                      : selectedTrain.status === "delayed"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {selectedTrain.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Speed:</span>
                <span className="font-mono font-medium text-gray-900">{selectedTrain.speed} km/h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Section:</span>
                <span className="font-mono text-gray-900">{selectedTrain.sectionId}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
