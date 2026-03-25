import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export default function Skincare() {
  const location = useLocation();
  const analysis = location.state?.analysis;
  const skinType = location.state?.skinType;

  const [routine, setRoutine] = useState({ morning: [], night: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!analysis) {
      alert("No analysis found!");
      setLoading(false);
      return;
    }

    const fetchRoutine = async () => {
      try {
        const res = await fetch("http://localhost:5001/skincare", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            skinType: skinType || "",
            acne: analysis?.acne || "no",
            pigmentation: analysis?.pigmentation || "no",
            dryness: analysis?.dryness || "no",
          }),
        });

        if (!res.ok) throw new Error("Network error");

        const data = await res.json();
        if (data.error) throw new Error(data.error);

        setRoutine(data);
      } catch (error) {
        alert("Failed to load skincare routine.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoutine();
  }, [analysis, skinType]);

  if (loading) return <p>Loading routine...</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to bottom right, #ffd5e8, #ffe9c7)",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "white",
          borderRadius: "25px",
          padding: "30px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            background: "linear-gradient(90deg, #ff4fa7, #ff7c60)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "bold",
          }}
        >
          ✨ Your Personalized Skincare Routine
        </h1>

        <h2 style={{ color: "#ff4fa7", marginBottom: "10px" }}>🌞 Morning Routine</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {routine.morning.map((step, i) => (
            <li key={i} style={{ padding: "10px", margin: "6px 0", background: "#ffe1ef", borderRadius: "12px" }}>
              {step}
            </li>
          ))}
        </ul>

        <h2 style={{ color: "#ff7a42", marginTop: "25px", marginBottom: "10px" }}>🌙 Night Routine</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {routine.night.map((step, i) => (
            <li key={i} style={{ padding: "10px", margin: "6px 0", background: "#ffe8d2", borderRadius: "12px" }}>
              {step}
            </li>
          ))}
        </ul>

        <button
          onClick={() => window.history.back()}
          style={{
            marginTop: "25px",
            background: "#3b4fce",
            color: "white",
            padding: "12px 20px",
            width: "100%",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          ⬅ Back
        </button>
      </div>
    </div>
  );
}
