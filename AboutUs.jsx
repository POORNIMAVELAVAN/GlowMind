import React, { useState } from "react";

export default function AboutUs() {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 px-6 py-24 flex justify-center overflow-hidden">

      {/* ✨ Decorative Glow Effects */}
      <div className="absolute top-32 left-10 w-40 h-40 bg-pink-300/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-24 right-16 w-48 h-48 bg-rose-300/40 rounded-full blur-[90px]"></div>

      {/* MAIN CARD */}
      <div className="relative max-w-6xl w-full bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 p-10 md:p-16 z-10">

        {/* TITLE */}
        <h1 className="text-center text-5xl md:text-6xl font-extrabold font-['Playfair_Display'] mb-10">
          <span className="bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            About GlowMind
          </span>
          <span className="ml-3">✨</span>
        </h1>

        {/* INTRO */}
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center max-w-4xl mx-auto mb-16">
          GlowMind is an intelligent skin health and beauty companion that blends
          artificial intelligence with self-care. Our mission is to help users
          understand their skin deeply and make confident, personalized beauty
          decisions — effortlessly.
        </p>

        {/* CONTENT SECTIONS */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* VISION */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-rose-600">
              🌿 Our Vision
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We envision a future where skincare is no longer based on trial
              and error. GlowMind uses AI and computer vision to analyze skin
              conditions and provide insights backed by data.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our goal is to empower individuals to care for their skin safely,
              scientifically, and confidently.
            </p>
          </div>

          {/* FEATURES */}
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-rose-600">
              🤖 What GlowMind Offers
            </h2>
            <ul className="space-y-4 text-lg text-gray-700">
              <li>✨ AI-powered facial skin analysis</li>
              <li>🧴 Personalized skincare routines</li>
              <li>💄 Makeup recommendations based on skin tone</li>
              <li>🥗 Healthy diet guidance for glowing skin</li>
              <li>📊 Simple, understandable skin reports</li>
            </ul>
          </div>
        </div>

        {/* WHY GLOWMIND (TOGGLE) */}
        <div className="mt-16 bg-white/60 backdrop-blur-xl rounded-2xl p-8 shadow-inner transition-all">

          <button
            onClick={() => setShowWhy(!showWhy)}
            className="w-full text-center text-3xl font-semibold text-rose-600 mb-4 flex items-center justify-center gap-2"
          >
            <span>💖</span>
            <span>Why Choose GlowMind?</span>
            <span className="text-xl">
              {showWhy ? "▲" : "▼"}
            </span>
          </button>

          {showWhy && (
            <p className="text-gray-700 text-lg text-center leading-relaxed max-w-4xl mx-auto animate-fadeIn">
              GlowMind bridges the gap between dermatology, technology, and beauty.
              Whether you are a skincare beginner or a beauty enthusiast, GlowMind
              adapts to your needs and guides you toward healthier, happier skin.
            </p>
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-20 text-center">
          <p className="text-xl md:text-2xl font-semibold text-gray-800">
            🌸 GlowMind — Where intelligence meets beauty.
          </p>
        </div>

      </div>
    </div>
  );
}
