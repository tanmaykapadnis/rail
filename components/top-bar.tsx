"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"

interface TopBarProps {
  userRole: string
}

export function TopBar({ userRole }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-gray-900">Authority Dashboard</h1>
        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
          {userRole}
        </Badge>
      </div>
      <div className="text-sm text-gray-600 font-mono">{currentTime.toLocaleTimeString()}</div>
    </div>
  )
}
