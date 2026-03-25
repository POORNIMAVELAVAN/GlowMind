import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!email) {
      alert("Please enter your email 💌");
      return;
    }
    navigate("/profile"); // go to ProfileSetup form
  };

  return (
    <div
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        height: "calc(100vh - 72px)", // navbar height
        backgroundImage: "url('/LoginWallpaper.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>

      {/* Login Card */}
      <div className="relative bg-white/80 backdrop-blur-2xl p-12 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] w-full max-w-md border border-white/40">
        
        <h2 className="text-4xl font-extrabold text-center mb-3">
          <span className="bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            Login
          </span>
          <span className="ml-2">💖</span>
        </h2>

        <p className="text-center text-gray-600 mb-8">
          Welcome back to <span className="font-semibold">GlowMind</span>
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-2xl mb-8
                     focus:outline-none focus:ring-2 focus:ring-rose-300
                     transition"
        />

        <button
          onClick={handleLogin}
          className="w-full py-4 rounded-2xl font-semibold text-lg text-white
                     bg-gradient-to-r from-rose-500 to-pink-500
                     hover:from-rose-600 hover:to-pink-600
                     shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Login
        </button>
      </div>
    </div>
  );
}
