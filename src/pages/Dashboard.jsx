import MapView from "../components/MapView";
import AIAnalysisPanel from "../components/AIAnalysisPanel";
import { useState } from "react";


const Dashboard = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        padding: "20px",
      }}
    >
      {/* 🔝 Header */}
      <div
        style={{
          marginBottom: "20px",
          padding: "15px 20px",
          background: "#0b3d91",
          color: "#fff",
          borderRadius: "10px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        🚁 Skylark Aerial Intelligence Dashboard
      </div>

      {/* 📦 Main Layout */}
      <div style={{ display: "flex", gap: "20px" }}>
        
        {/* 🗺 Map Card */}
        <div
          style={{
            flex: 2,
            background: "#fff",
            borderRadius: "12px",
            padding: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>🗺 Live Surveillance</h3>
          <MapView setSelectedEvent={setSelectedEvent} />

        </div>

        {/* 🧠 AI Panel */}
        <div style={{ flex: 1 }}>
          <AIAnalysisPanel selectedEvent={selectedEvent} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;