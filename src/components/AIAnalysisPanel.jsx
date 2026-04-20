import { useState } from "react";
import axios from "axios";

const AIAnalysisPanel = ({ selectedEvent }) => {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [reviewStatus, setReviewStatus] = useState(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setReviewStatus(null); // ✅ reset status when new analysis starts

    try {
      const res = await axios.get("https://skylark-backend-t03e.onrender.com/api/analyze");
      setAnalysis(res.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    
    <div
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >

      {selectedEvent && (
  <div
    style={{
      background: "#fff3cd",
      padding: "10px",
      borderRadius: "6px",
      marginBottom: "10px",
    }}
  >
    <strong>🔍 Investigating:</strong> {selectedEvent.type} at{" "}
    {selectedEvent.location}
  </div>
)}
      <h2>AI Night Analysis</h2>

      {/* 🔘 Analyze Button */}
      <button
        onClick={handleAnalyze}
        disabled={loading}
        style={{
          padding: "10px 16px",
          background: "#0b3d91",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Analyzing..." : "Analyze Night Activity"}
      </button>

      {/* 🧠 Loading Message */}
      {loading && (
        <p>
          🧠 AI is analyzing events, correlating data, and generating insights...
        </p>
      )}


      
      

      {/* 📊 Analysis Result */}
      {analysis && (
        <div style={{ marginTop: "20px" }}>

          {/* 🧠 Explanation */}
          <p>
            This analysis is based on multiple event correlations including access failures,
            vehicle movement, and perimeter alerts combined with drone patrol verification.
          </p>

          {/* 📌 Summary */}
          <h3>🧠 AI Summary</h3>
          <p>{analysis.summary}</p>

          {/* ⚠️ Risk */}
          <div style={{ marginTop: "10px" }}>
            <span
              style={{
                padding: "6px 10px",
                borderRadius: "20px",
                color: "#fff",
                fontSize: "12px",
                background:
                  analysis.risk === "High"
                    ? "#dc3545"
                    : analysis.risk === "Medium"
                      ? "#ffc107"
                      : "#28a745",
              }}
            >
              ⚠️ {analysis.risk} Risk
            </span>
          </div>

          {/* 📊 Confidence */}
          <h4>📊 Confidence: {analysis.confidence}</h4>

          {/* 🛠 Actions */}
          <h4>🛠 Recommended Actions:</h4>
          <div style={{ marginTop: "10px" }}>
            {analysis.actions.map((action, index) => (
              <div
                key={index}
                style={{
                  background: "#f1f3f6",
                  padding: "8px",
                  borderRadius: "6px",
                  marginBottom: "5px",
                  fontSize: "14px",
                }}
              >
                🔹 {action}
              </div>
            ))}
          </div>

          {/* ✅ ❌ Review Buttons */}
          <div style={{ marginTop: "15px" }}>
            <button
              onClick={() => setReviewStatus("approved")}
              style={{
                padding: "8px 12px",
                background: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              ✅ Approve
            </button>

            <button
              onClick={() => setReviewStatus("rejected")}
              style={{
                padding: "8px 12px",
                background: "#dc3545",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                marginLeft: "10px",
                cursor: "pointer",
              }}
            >
              ❌ Reject
            </button>
          </div>

          {/* 📌 Review Status */}
          {reviewStatus && (
            <div
              style={{
                marginTop: "10px",
                padding: "6px 10px",
                borderRadius: "20px",
                display: "inline-block",
                background:
                  reviewStatus === "approved" ? "#28a745" : "#dc3545",
                color: "#fff",
                fontSize: "12px",
              }}
            >
              {reviewStatus.toUpperCase()}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIAnalysisPanel;