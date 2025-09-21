"use client"

export function KpiBar() {
  const kpis = [
    { label: "Throughput", value: "24", unit: "trains/hr" },
    { label: "Avg Delay", value: "2.3", unit: "mins" },
    { label: "Punctuality", value: "94.2", unit: "%" },
  ]

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex space-x-8">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {kpi.value}
              <span className="text-sm text-gray-500 ml-1">{kpi.unit}</span>
            </div>
            <div className="text-sm text-gray-600">{kpi.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
