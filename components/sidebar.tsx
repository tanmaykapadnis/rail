"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const sections = [
  { id: "section-a", name: "Section A", status: "active" },
  { id: "section-b", name: "Section B", status: "occupied" },
  { id: "section-c", name: "Section C", status: "clear" },
]

export function Sidebar() {
  const [selectedSection, setSelectedSection] = useState("section-a")

  return (
    <div className="w-48 bg-gray-50 border-r border-gray-200 p-4">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Sections</h3>
      <div className="space-y-2">
        {sections.map((section) => (
          <Button
            key={section.id}
            variant={selectedSection === section.id ? "default" : "ghost"}
            className={`w-full justify-start text-left ${
              selectedSection === section.id ? "bg-purple-700 hover:bg-purple-800" : "hover:bg-gray-100"
            }`}
            onClick={() => setSelectedSection(section.id)}
          >
            <div className="flex items-center space-x-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  section.status === "active"
                    ? "bg-green-500"
                    : section.status === "occupied"
                      ? "bg-red-500"
                      : "bg-gray-400"
                }`}
              />
              <span className="text-sm">{section.name}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  )
}
