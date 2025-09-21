# Authority Dashboard Demo Guide

## Quick Demo Script

### 1. Start the Application
\`\`\`bash
# Terminal 1: Start frontend
npm run dev

# Terminal 2: Start backend
cd backend && npm start
\`\`\`

### 2. Login Flow
- Open http://localhost:3000
- Enter any email (e.g., "controller@railway.com")
- Click "Login as Controller"

### 3. Dashboard Features Demo

**Real-time Map Visualization:**
- Watch trains move automatically every 2 seconds
- Observe track segments colored by occupancy (green=clear, yellow=reserved, red=occupied)
- Train icons show movement status (blue=moving, gray=stopped)

**AI Recommendations:**
- 3 initial recommendations appear in the right panel
- New recommendations arrive via WebSocket occasionally
- Click "Accept" or "Reject" to interact with recommendations
- Actions are sent to backend API and logged

**KPI Monitoring:**
- Top bar shows live metrics: Throughput (24 trains/hr), Avg Delay (2.3 mins), Punctuality (94.2%)
- Real-time clock in top-right corner

**Optimizer Control:**
- Adjust safety margin slider (50-100%)
- Click "Run Optimizer" to simulate AI optimization
- Button shows "Running..." state for 3 seconds

**Event Log:**
- Bottom panel shows last 5 system events
- Color-coded by type (green=success, yellow=warning, blue=info)
- Timestamps in HH:MM:SS format

**Section Management:**
- Left sidebar shows 3 track sections with status indicators
- Click sections to switch focus (visual feedback)

### 4. WebSocket Features
- Train positions update in real-time from backend
- New AI recommendations pushed automatically
- Automatic reconnection if connection drops
- Fallback to local updates when offline

### 5. API Testing
\`\`\`bash
# Test API endpoints
curl http://localhost:3001/api/sections
curl http://localhost:3001/api/trains
curl http://localhost:3001/api/recommendations

# Test action approval
curl -X POST http://localhost:3001/api/actions/approve \
  -H "Content-Type: application/json" \
  -d '{"recommendationId":"rec-1","action":"accept"}'
\`\`\`

## Architecture Highlights

- **Frontend**: React + TypeScript + Next.js + Tailwind CSS
- **Backend**: Node.js + Express + WebSocket
- **Real-time**: WebSocket for live train updates and recommendations
- **Visualization**: HTML5 Canvas for train/track rendering
- **UI**: shadcn/ui components with purple accent theme
- **Mock Data**: All data simulated for hackathon demo

## Key Demo Points

1. **Hackathon-Ready**: Complete working prototype in minimal codebase
2. **Real-time Updates**: Live WebSocket integration with fallback
3. **Clean UI**: White theme with purple accents, intuitive layout
4. **AI Integration**: Mock AI recommendations with interactive approval
5. **Scalable Architecture**: Modular components, clear separation of concerns

Perfect for demonstrating AI-powered traffic control concepts in a hackathon setting!
