import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fdf2f8, #fce7f3)",
        fontFamily: "Segoe UI, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* CENTERED HEADING */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "30px",  // reduced from 40px
          paddingBottom: "10px", // reduced from 20px
        }}
      >
        <span style={{ fontSize: "60px", fontFamily: "'Times New Roman', Times, serif", fontWeight: "700" }}>
          ✨
        </span>
        <span
          style={{
            fontSize: "60px",
            fontWeight: "700",
            fontFamily: "'Times New Roman', Times, serif",
            background: "linear-gradient(90deg, #a21caf, #f43f5e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "1px",
            margin: "0 10px",
          }}
        >
          GlowMind
        </span>
        <span style={{ fontSize: "60px", fontFamily: "'Times New Roman', Times, serif", fontWeight: "700" }}>
          ✨
        </span>
      </div>

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "flex-start", // changed from center
          justifyContent: "center",
          paddingTop: "20px", // control the space between heading and content
        }}
      >
        <div
          style={{
            width: "90%",
            maxWidth: "1200px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "50px",
          }}
        >
          {/* LEFT — IMAGE */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <img
              src="/glow.jpg"
              alt="GlowMind"
              style={{
                maxHeight: "65vh",
                width: "100%",
                objectFit: "cover",
                borderRadius: "26px",
                boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
              }}
            />
          </div>

          {/* RIGHT — TEXT */}
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: "19px",
                color: "#444",
                lineHeight: "1.6",
                marginBottom: "22px",
              }}
            >
              Your AI-powered wellness companion that helps you
              understand your skin, lifestyle, and self-care needs — all in
              one smart platform.
            </p>

            <ul
              style={{
                fontSize: "17px",
                color: "#555",
                lineHeight: "1.7",
                paddingLeft: "20px",
                marginBottom: "30px",
              }}
            >
              <li>✨ AI glow & skin analysis</li>
              <li>💄 Personalized skincare & makeup tips</li>
              <li>🥗 Healthy diet recommendations</li>
              <li>🌸 Holistic self-care insights</li>
            </ul>

            <button
              onClick={() => navigate("/login")}
              style={{
                padding: "14px 40px",
                borderRadius: "40px",
                border: "none",
                background: "linear-gradient(90deg, #a21caf, #ec4899)",
                color: "white",
                fontSize: "17px",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 12px 25px rgba(162,28,175,0.35)",
              }}
            >
              Explore GlowMind ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
