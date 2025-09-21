const http = require("http")
const url = require("url")

// Mock data
const sections = [
  { id: "section-a", name: "Section A", status: "active" },
  { id: "section-b", name: "Section B", status: "occupied" },
  { id: "section-c", name: "Section C", status: "clear" },
]

const trains = [
  { id: "train-1", sectionId: "section-a", speed: 45, status: "moving" },
  { id: "train-2", sectionId: "section-b", speed: 0, status: "stopped" },
  { id: "train-3", sectionId: "section-c", speed: 60, status: "moving" },
]

const recommendations = [
  {
    id: "rec-1",
    title: "Optimize Train-2 Route",
    description: "Reroute via Section C to reduce delay by 3 minutes",
    priority: "high",
    timestamp: new Date().toISOString(),
  },
]

// Simple HTTP server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true)
  const path = parsedUrl.pathname
  const query = parsedUrl.query

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*")
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
  res.setHeader("Access-Control-Allow-Headers", "Content-Type")
  res.setHeader("Content-Type", "application/json")

  if (req.method === "OPTIONS") {
    res.writeHead(200)
    res.end()
    return
  }

  // API Routes
  if (path === "/api/sections") {
    res.writeHead(200)
    res.end(JSON.stringify(sections))
  } else if (path === "/api/trains") {
    const { sectionId } = query
    if (sectionId) {
      const sectionTrains = trains.filter((train) => train.sectionId === sectionId)
      res.writeHead(200)
      res.end(JSON.stringify(sectionTrains))
    } else {
      res.writeHead(200)
      res.end(JSON.stringify(trains))
    }
  } else if (path === "/api/recommendations") {
    res.writeHead(200)
    res.end(JSON.stringify(recommendations))
  } else if (path === "/api/actions/approve" && req.method === "POST") {
    let body = ""
    req.on("data", (chunk) => {
      body += chunk.toString()
    })
    req.on("end", () => {
      try {
        const { recommendationId, action } = JSON.parse(body)
        console.log(`Action ${action} for recommendation ${recommendationId}`)
        res.writeHead(200)
        res.end(JSON.stringify({ success: true, message: `Recommendation ${action}ed` }))
      } catch (error) {
        res.writeHead(400)
        res.end(JSON.stringify({ error: "Invalid JSON" }))
      }
    })
  } else {
    res.writeHead(404)
    res.end(JSON.stringify({ error: "Not found" }))
  }
})

// Mock real-time updates (simulate WebSocket behavior)
setInterval(() => {
  // Update train positions
  trains.forEach((train) => {
    if (train.status === "moving") {
      train.speed = Math.max(0, train.speed + Math.random() * 10 - 5)
    }
  })

  console.log(
    "[v0] Updated train positions:",
    trains.map((t) => `${t.id}: ${t.speed.toFixed(1)} km/h`),
  )
}, 5000)

const PORT = process.env.PORT || 3001
server.listen(PORT, () => {
  console.log(`[v0] Authority Dashboard Backend running on port ${PORT}`)
  console.log(`[v0] Available endpoints:`)
  console.log(`[v0] - GET /api/sections`)
  console.log(`[v0] - GET /api/trains`)
  console.log(`[v0] - GET /api/recommendations`)
  console.log(`[v0] - POST /api/actions/approve`)
})
