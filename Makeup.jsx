import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function MakeupRecommendation() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const skinType = state?.skinType || "unknown";
  const analysis = state?.analysis || {};

  const acne = analysis.acne?.toLowerCase() || "";
  const pigmentation = analysis.pigmentation?.toLowerCase() || "";

  /* -----------------------------------------------
     SPECIAL MAKEUP FIXES FOR ACNE & PIGMENTATION
  ------------------------------------------------ */

  const acneFix = () => {
    if (acne.includes("mild")) {
      return [
        "Use ORANGE corrector (very thin layer) under eyes or dark spots.",
        "Choose concealer 1 shade lighter than your foundation.",
        "Use lightweight foundation: Maybelline Fit Me / NARS Sheer Glow.",
        "Avoid heavy powder—just apply on T-zone."
      ];
    }
    if (acne.includes("moderate")) {
      return [
        "Use PEACH corrector for deeper dark spots.",
        "Use full-coverage concealer like Tarte Shape Tape.",
        "Apply matte foundation for oily or hydrating matte for dry.",
        "Set acne areas using loose powder for oil control."
      ];
    }
    if (acne.includes("severe")) {
      return [
        "Use GREEN corrector first on red bumps.",
        "Apply YELLOW corrector on dark marks.",
        "Use full-coverage foundation: Estée Lauder Double Wear / Huda Beauty.",
        "Use loose powder (Maybelline Fit Me Loose).",
        "Avoid cream blush—use powder formulas only."
      ];
    }
    return ["No acne detected — follow normal base routine."];
  };

  const pigmentationFix = () => {
    if (pigmentation.includes("mild")) {
      return [
        "Use peach corrector under eyes & around mouth.",
        "Use light/medium coverage foundation.",
        "Concealer shade must match EXACT skin tone."
      ];
    }
    if (pigmentation.includes("moderate")) {
      return [
        "Use ORANGE corrector on darker areas (mouth/cheeks).",
        "Use medium-to-full coverage foundation.",
        "Use a slightly darker concealer first, then exact shade on top."
      ];
    }
    if (pigmentation.includes("severe")) {
      return [
        "Apply DEEP ORANGE corrector generously.",
        "Use full-coverage matte foundation only.",
        "Use thick concealer (LA Girl Pro HD / Shape Tape).",
        "Set with Banana powder (Maybelline Loose 20)."
      ];
    }
    return ["No pigmentation visible — normal routine is enough."];
  };

  /* ---------------------------------------------------------
     FULL PROFESSIONAL MAKEUP ARTIST KIT (BASED ON SKIN TYPE)
  ---------------------------------------------------------- */

  const proKit = {
    oily: {
      primer: ["Benefit Porefessional Matte Rescue", "Maybelline Fit Me Matte + Poreless Primer"],
      foundation: ["Estée Lauder Double Wear – Warm/Neutral shades", "L'Oréal Infallible 24H Matte Cover"],
      concealer: ["Too Faced Born This Way", "Maybelline Age Rewind – Neutralizer/Warm Honey"],
      blush: ["MAC Powder Blush – Peaches", "Lakme Absolute Blush Duo"],
      contour: ["Hoola Bronzer by Benefit", "Kiko Milano Sculpt Stick"],
      highlighter: ["Becca Champagne Pop", "Maybelline Master Chrome – Molten Gold"],
      lips: ["Nude: Maybelline Superstay Nude Nuance", "Pink: Nykaa Boho", "Red: MAC Ruby Woo"],
      setting: ["Urban Decay All Nighter (Matte)", "Swiss Beauty Makeup Fixer"]
    },
    combination: {
      primer: ["Smashbox Photo Finish Primer", "Insight Oil-Free Primer"],
      foundation: ["NARS Natural Radiant – Punjab/Stromboli", "Maybelline Fit Me – 310/330"],
      concealer: ["Tarte Shape Tape – Medium Honey", "Swiss Beauty Liquid Concealer"],
      blush: ["Rare Beauty Liquid Blush – Joy", "MAC Sheertone Blush – Gingerly"],
      contour: ["Fenty Contour Stick – Mocha", "Revolution Contour Palette"],
      highlighter: ["Wet n Wild Precious Petals", "Rare Beauty Liquid Highlighter"],
      lips: ["Nude: Charlotte Tilbury Pillow Talk", "Pink: Nykaa It Girl", "Red: Maybelline Dancer"],
      setting: ["MAC Fix+ (Hydrating)", "Blue Heaven Makeup Fixer"]
    },
    dry: {
      primer: ["Charlotte Tilbury Magic Cream", "NYX Honey Dew Me Up"],
      foundation: ["NARS Sheer Glow – Punjab/Barcelona", "LA Girl Pro Coverage HD"],
      concealer: ["NARS Radiant Creamy Concealer", "Swiss Beauty HD Concealer"],
      blush: ["Rare Beauty Liquid – Joy/Happy", "Kay Beauty Creme Blush"],
      contour: ["Fenty Cream Contour – Amber/Brown", "Elf Cream Contour Palette"],
      highlighter: ["MAC Soft & Gentle", "Ilana Celestial Pop"],
      lips: ["Nude: Huda Beauty Trendsetter", "Pink: Maybelline Touch of Spice", "Red: Sephora Lip Stain 01"],
      setting: ["Charlotte Tilbury Airbrush Spray", "Swiss Beauty Dewy Setting Spray"]
    },
    sensitive: {
      primer: ["Clinique Hydrating Primer", "DermaCo Sensitive Skin Primer"],
      foundation: ["BareMinerals Powder Foundation", "Mamaearth Glow Serum Foundation"],
      concealer: ["Kosas Revealer Clean Concealer", "Mamaearth Concealer"],
      blush: ["BareMinerals Mineral Blush", "Just Herbs Lip & Cheek Tint"],
      contour: ["Physicians Formula Butter Bronzer", "Mamaearth Contour Stick"],
      highlighter: ["Saie Dew Balm", "Ilana Highlighter"],
      lips: ["Nude: Just Herbs Ayurvedic Lipstick", "Pink: Earth Rhythm Lip Tint", "Red: Ruby’s Organics Red"],
      setting: ["Clinique Moisture Surge Spray", "Earth Rhythm Dewy Mist"]
    },
    normal: { 
      primer: ["Smashbox Photo Finish Primer", "NYX Hydra Touch Primer"],
      foundation: ["Maybelline Fit Me Dewy + Smooth – 120/220", "NARS Sheer Glow – Fiji/Deauville"],
      concealer: ["Maybelline Age Rewind – Neutralizer", "Tarte Shape Tape – Fair/Light"],
      blush: ["MAC Powder Blush – Melba", "Milani Baked Blush – Luminoso"],
      contour: ["NYX Highlight & Contour Pro Palette", "Benefit Hoola Bronzer"],
      highlighter: ["Becca Shimmering Skin Perfector – Moonstone", "Wet n Wild MegaGlo – Precious Petals"],
      lips: ["Nude: Maybelline Superstay Nude", "Pink: NYX Soft Matte Lip Cream – Istanbul", "Red: Revlon Super Lustrous – Really Red"],
      setting: ["Urban Decay All Nighter Setting Spray", "NYX Dewy Finish Setting Spray"]
    }
  };

  // Fallback to 'normal' if not any of the 4 types
  const recognizedTypes = ["oily", "dry", "combination", "sensitive"];
  const kit = recognizedTypes.includes(skinType?.toLowerCase())
    ? proKit[skinType.toLowerCase()]
    : proKit.normal;

  /* ---------------------------------------------------------
                          UI SECTION
  ---------------------------------------------------------- */

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-pink-100 via-rose-200 to-amber-100 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white/90 rounded-3xl p-8 shadow-xl overflow-auto max-h-screen">

        <h1 className="text-3xl font-extrabold text-center mb-6">
          Makeup Recommendation 💄
        </h1>

        <p className="text-gray-700 text-center mb-8">
          Personalized makeup suggestions based on your skin type: <strong>{skinType}</strong>
        </p>

        {/* ---------------- FULL MAKEUP ROUTINE ---------------- */}
        <h2 className="text-2xl font-bold mb-4 text-pink-600">
          FULL MAKEUP ROUTE (START ➜ END)
        </h2>
        <ul className="list-disc ml-6 space-y-2 text-gray-700">
          <li>Cleanser → Moisturizer → Sunscreen → Primer</li>
          <li>Foundation → Concealer → Color Corrector</li>
          <li>Contour → Bronzer → Blush → Highlighter</li>
          <li>Brows → Eyeshadow → Eyeliner → Mascara</li>
          <li>Lip Liner → Lipstick / Gloss</li>
          <li>Setting Spray</li>
        </ul>

        {/* ---------------- ACNE & PIGMENTATION ---------------- */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-rose-600 mb-4">
            Special Skin Concern Makeup Fixes
          </h2>

          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-2 text-pink-700">
              Acne Correction ({analysis.acne || "none"})
            </h3>
            <ul className="list-disc ml-6 space-y-1 text-gray-700">
              {acneFix().map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold text-lg mb-2 text-pink-700">
              Pigmentation Correction ({analysis.pigmentation || "none"})
            </h3>
            <ul className="list-disc ml-6 space-y-1 text-gray-700">
              {pigmentationFix().map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------------- PRO KIT BASED ON SKIN TYPE ---------------- */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-pink-600 mb-4">
            Full Makeup Artist Kit for {skinType} Skin
          </h2>

          <div className="space-y-6 text-gray-800">
            <Section title="Primer" items={kit.primer} />
            <Section title="Foundation" items={kit.foundation} />
            <Section title="Concealer" items={kit.concealer} />
            <Section title="Blush Shades" items={kit.blush} />
            <Section title="Contour/Bronzer" items={kit.contour} />
            <Section title="Highlighter" items={kit.highlighter} />
            <Section title="Lip Shades" items={kit.lips} />
            <Section title="Setting Spray" items={kit.setting} />
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate(-1)}
            className="bg-gray-600 text-white px-6 py-3 rounded-full hover:bg-gray-700 transition"
          >
            ⬅ Back
          </button>
        </div>
      </div>
    </div>
  );
}

/* Small reusable component */
function Section({ title, items }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <ul className="list-disc ml-6 space-y-1">
        {items.map((i, index) => (
          <li key={index}>{i}</li>
        ))}
      </ul>
    </div>
  );
}
