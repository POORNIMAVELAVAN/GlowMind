import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/* -----------------------------------------------------
   WEEKLY PLANS (VEG + NON-VEG) FOR EACH SKIN TYPE
------------------------------------------------------*/

// 🔵 DRY SKIN WEEKLY PLAN
const weeklyPlanDry = [
  {
    day: "Monday",
    veg: {
      breakfast: "Oats with almonds + banana",
      lunch: "Vegetable khichdi + ghee",
      snack: "Coconut water",
      dinner: "Avocado salad",
    },
    nonveg: {
      breakfast: "Scrambled eggs + whole-grain toast",
      lunch: "Grilled salmon + veggies",
      snack: "Yogurt + honey",
      dinner: "Chicken soup",
    },
  },
  {
    day: "Tuesday",
    veg: {
      breakfast: "Spinach + banana smoothie with flax seeds",
      lunch: "Paneer curry + brown rice",
      snack: "Walnuts",
      dinner: "Sweet potato stir-fry",
    },
    nonveg: {
      breakfast: "Spinach omelette",
      lunch: "Grilled chicken + quinoa",
      snack: "Boiled egg",
      dinner: "Fish curry",
    },
  },
  {
    day: "Wednesday",
    veg: {
      breakfast: "Ragi porridge + dates",
      lunch: "Veg pulao + curd",
      snack: "Buttermilk",
      dinner: "Dal soup + soft roti",
    },
    nonveg: {
      breakfast: "Egg + avocado toast",
      lunch: "Chicken curry + rice",
      snack: "Greek yogurt",
      dinner: "Fish stew",
    },
  },
  {
    day: "Thursday",
    veg: {
      breakfast: "Poha + peanuts",
      lunch: "Rajma + rice",
      snack: "Pumpkin seeds",
      dinner: "Vegetable pasta",
    },
    nonveg: {
      breakfast: "Scrambled eggs",
      lunch: "Grilled fish + mashed potatoes",
      snack: "Protein shake",
      dinner: "Chicken broth",
    },
  },
  {
    day: "Friday",
    veg: {
      breakfast: "Upma + veggies",
      lunch: "Toor dal + roti",
      snack: "Fruit bowl",
      dinner: "Paneer bhurji",
    },
    nonveg: {
      breakfast: "Egg wrap",
      lunch: "Chicken biryani (light)",
      snack: "Milk + almonds",
      dinner: "Fish fry + salad",
    },
  },
  {
    day: "Saturday",
    veg: {
      breakfast: "Idli + peanut chutney",
      lunch: "Mixed vegetable curry + rice",
      snack: "Tender coconut",
      dinner: "Paneer tikka",
    },
    nonveg: {
      breakfast: "Boiled eggs + toast",
      lunch: "Chicken rice bowl",
      snack: "Yogurt smoothie",
      dinner: "Grilled prawns",
    },
  },
  {
    day: "Sunday",
    veg: {
      breakfast: "Smoothie bowl + chia seeds",
      lunch: "Veg biryani",
      snack: "Trail mix",
      dinner: "Stuffed capsicum",
    },
    nonveg: {
      breakfast: "Egg muffins",
      lunch: "Fish biryani",
      snack: "Chicken salad cup",
      dinner: "Chicken soup",
    },
  },
];

// 🔵 OILY SKIN WEEKLY PLAN
const weeklyPlanOily = [
  {
    day: "Monday",
    veg: {
      breakfast: "Oats + berries",
      lunch: "Brown rice + dal + cucumber salad",
      snack: "Green tea",
      dinner: "Vegetable soup",
    },
    nonveg: {
      breakfast: "Boiled eggs",
      lunch: "Grilled chicken + veggies",
      snack: "Greek yogurt",
      dinner: "Steamed fish",
    },
  },
  {
    day: "Tuesday",
    veg: {
      breakfast: "Idli + sambar",
      lunch: "Millet salad",
      snack: "Apple",
      dinner: "Vegetable upma",
    },
    nonveg: {
      breakfast: "Egg-white omelette",
      lunch: "Chicken salad",
      snack: "Yogurt smoothie",
      dinner: "Chicken broth",
    },
  },
  {
    day: "Wednesday",
    veg: {
      breakfast: "Methi paratha + curd",
      lunch: "Veg oats khichdi",
      snack: "Carrot sticks",
      dinner: "Tomato soup",
    },
    nonveg: {
      breakfast: "Scrambled egg whites",
      lunch: "Fish grilled + veggies",
      snack: "Fruit yogurt",
      dinner: "Chicken stew",
    },
  },
  {
    day: "Thursday",
    veg: {
      breakfast: "Fruit bowl",
      lunch: "Moong dal + rotis",
      snack: "Nuts mix",
      dinner: "Sprouts salad",
    },
    nonveg: {
      breakfast: "Poached eggs",
      lunch: "Chicken rice bowl",
      snack: "Protein yogurt",
      dinner: "Fish curry (light)",
    },
  },
  {
    day: "Friday",
    veg: {
      breakfast: "Upma + veggies",
      lunch: "Mixed veg curry + rice",
      snack: "Lemon tea",
      dinner: "Vegetable poha",
    },
    nonveg: {
      breakfast: "Egg + toast",
      lunch: "Light chicken biryani",
      snack: "Buttermilk",
      dinner: "Fish soup",
    },
  },
  {
    day: "Saturday",
    veg: {
      breakfast: "Besan chilla",
      lunch: "Paneer salad bowl",
      snack: "Cucumber slices",
      dinner: "Veg sandwich",
    },
    nonveg: {
      breakfast: "Soft boiled eggs",
      lunch: "Chicken stir fry",
      snack: "Fruit bowl",
      dinner: "Fish roll",
    },
  },
  {
    day: "Sunday",
    veg: {
      breakfast: "Smoothie with seeds",
      lunch: "Khichdi",
      snack: "Green tea",
      dinner: "Corn soup",
    },
    nonveg: {
      breakfast: "Egg omelette",
      lunch: "Fish rice bowl",
      snack: "Yogurt",
      dinner: "Chicken soup",
    },
  },
];

// 🔵 COMBINATION SKIN WEEKLY PLAN
const weeklyPlanCombination = [
  {
    day: "Monday",
    veg: {
      breakfast: "Besan chilla + mint chutney",
      lunch: "Dal + mixed veg + rice",
      snack: "Coconut water",
      dinner: "Veg soup",
    },
    nonveg: {
      breakfast: "Egg toast",
      lunch: "Grilled chicken + rice",
      snack: "Greek yogurt",
      dinner: "Fish curry",
    },
  },
  {
    day: "Tuesday",
    veg: {
      breakfast: "Fruit bowl + pumpkin seeds",
      lunch: "Paneer rice bowl",
      snack: "Nuts mix",
      dinner: "Khichdi",
    },
    nonveg: {
      breakfast: "Omelette + toast",
      lunch: "Chicken fried rice",
      snack: "Boiled egg",
      dinner: "Chicken stew",
    },
  },
  {
    day: "Wednesday",
    veg: {
      breakfast: "Oats + chia",
      lunch: "Veg pulao + curd",
      snack: "Apple",
      dinner: "Dal soup",
    },
    nonveg: {
      breakfast: "Egg muffin",
      lunch: "Chicken rice bowl",
      snack: "Yogurt cup",
      dinner: "Fish fry",
    },
  },
  {
    day: "Thursday",
    veg: {
      breakfast: "Poha + peanuts",
      lunch: "Rajma + rice",
      snack: "Green tea",
      dinner: "Paneer tikka",
    },
    nonveg: {
      breakfast: "Scrambled eggs",
      lunch: "Fish grilled",
      snack: "Protein shake",
      dinner: "Chicken broth",
    },
  },
  {
    day: "Friday",
    veg: {
      breakfast: "Upma",
      lunch: "Veg curry + rotis",
      snack: "Fruit bowl",
      dinner: "Veg pasta",
    },
    nonveg: {
      breakfast: "Egg wrap",
      lunch: "Light chicken biryani",
      snack: "Buttermilk",
      dinner: "Fish curry",
    },
  },
  {
    day: "Saturday",
    veg: {
      breakfast: "Idli + chutney",
      lunch: "Paneer sabzi + rice",
      snack: "Coconut water",
      dinner: "Veg sandwich",
    },
    nonveg: {
      breakfast: "Boiled eggs",
      lunch: "Chicken curry",
      snack: "Yogurt smoothie",
      dinner: "Grilled prawns",
    },
  },
  {
    day: "Sunday",
    veg: {
      breakfast: "Smoothie bowl",
      lunch: "Veg biryani",
      snack: "Nuts",
      dinner: "Mixed veg soup",
    },
    nonveg: {
      breakfast: "Egg omelette",
      lunch: "Fish biryani",
      snack: "Chicken salad cup",
      dinner: "Chicken stew",
    },
  },
];

// 🔵 SENSITIVE SKIN WEEKLY PLAN
const weeklyPlanSensitive = [
  {
    day: "Monday",
    veg: {
      breakfast: "Soaked almonds + banana",
      lunch: "Soft dal + rice + veggies",
      snack: "Chamomile tea",
      dinner: "Moong dal khichdi",
    },
    nonveg: {
      breakfast: "Boiled eggs",
      lunch: "Steamed chicken + rice",
      snack: "Yogurt (plain)",
      dinner: "Chicken soup",
    },
  },
  {
    day: "Tuesday",
    veg: {
      breakfast: "Oats + apple",
      lunch: "Spinach dal + rotis",
      snack: "Coconut water",
      dinner: "Vegetable clear soup",
    },
    nonveg: {
      breakfast: "Egg omelette (less spice)",
      lunch: "Boiled fish + rice",
      snack: "Yogurt drink",
      dinner: "Chicken broth",
    },
  },
  {
    day: "Wednesday",
    veg: {
      breakfast: "Rice porridge",
      lunch: "Soft sabzi + rice",
      snack: "Herbal tea",
      dinner: "Dal kichdi",
    },
    nonveg: {
      breakfast: "Soft boiled eggs",
      lunch: "Steamed fish + veggies",
      snack: "Plain yogurt",
      dinner: "Chicken soup (mild)",
    },
  },
  {
    day: "Thursday",
    veg: {
      breakfast: "Banana smoothie",
      lunch: "Moong dal + soft roti",
      snack: "Dry fruits",
      dinner: "Oats soup",
    },
    nonveg: {
      breakfast: "Soft scrambled eggs",
      lunch: "Chicken rice bowl",
      snack: "Milk + honey",
      dinner: "Fish stew (mild)",
    },
  },
  {
    day: "Friday",
    veg: {
      breakfast: "Upma (low spice)",
      lunch: "Rice + dal",
      snack: "Fruit bowl",
      dinner: "Plain veg pasta",
    },
    nonveg: {
      breakfast: "Egg + toast",
      lunch: "Chicken curry (mild)",
      snack: "Buttermilk",
      dinner: "Fish soup",
    },
  },
  {
    day: "Saturday",
    veg: {
      breakfast: "Idli + chutney (mild)",
      lunch: "Paneer curry (soft) + rice",
      snack: "Cucumber slices",
      dinner: "Lentil soup",
    },
    nonveg: {
      breakfast: "Egg-white omelette",
      lunch: "Steamed chicken + rice",
      snack: "Yogurt smoothie",
      dinner: "Fish curry (mild)",
    },
  },
  {
    day: "Sunday",
    veg: {
      breakfast: "Smoothie bowl",
      lunch: "Khichdi",
      snack: "Chamomile tea",
      dinner: "Veg rice bowl",
    },
    nonveg: {
      breakfast: "Soft boiled eggs",
      lunch: "Fish + rice",
      snack: "Plain yogurt",
      dinner: "Chicken broth",
    },
  },
];

/* -----------------------------------------------------
   NEW: NORMAL SKIN WEEKLY PLAN (DEFAULT/FALLBACK)
------------------------------------------------------*/

const weeklyPlanNormal = [
  {
    day: "Monday",
    veg: {
      breakfast: "Vegetable oats",
      lunch: "Dal + roti + sabzi",
      snack: "Fruit bowl",
      dinner: "Veg pulao",
    },
    nonveg: {
      breakfast: "Egg omelette",
      lunch: "Chicken curry + rice",
      snack: "Yogurt",
      dinner: "Fish fry + salad",
    },
  },
  {
    day: "Tuesday",
    veg: {
      breakfast: "Poha + peanuts",
      lunch: "Paneer rice bowl",
      snack: "Coconut water",
      dinner: "Veg pasta",
    },
    nonveg: {
      breakfast: "Boiled eggs",
      lunch: "Grilled chicken rice bowl",
      snack: "Smoothie",
      dinner: "Chicken soup",
    },
  },
  {
    day: "Wednesday",
    veg: {
      breakfast: "Idli + chutney",
      lunch: "Rajma + rice",
      snack: "Trail mix",
      dinner: "Veg soup",
    },
    nonveg: {
      breakfast: "Egg sandwich",
      lunch: "Fish curry + rice",
      snack: "Milk + nuts",
      dinner: "Chicken stew",
    },
  },
  {
    day: "Thursday",
    veg: {
      breakfast: "Upma",
      lunch: "Mixed veg sabzi + roti",
      snack: "Lassi",
      dinner: "Paneer bhurji",
    },
    nonveg: {
      breakfast: "Scrambled eggs",
      lunch: "Chicken biryani (light)",
      snack: "Greek yogurt",
      dinner: "Grilled fish",
    },
  },
  {
    day: "Friday",
    veg: {
      breakfast: "Fruit smoothie",
      lunch: "Dal khichdi",
      snack: "Nuts mix",
      dinner: "Vegetable noodles",
    },
    nonveg: {
      breakfast: "Egg salad",
      lunch: "Chicken rice bowl",
      snack: "Buttermilk",
      dinner: "Fish soup",
    },
  },
  {
    day: "Saturday",
    veg: {
      breakfast: "Ragi dosa",
      lunch: "Paneer curry + roti",
      snack: "Cucumber slices",
      dinner: "Vegetable roll",
    },
    nonveg: {
      breakfast: "Egg porridge",
      lunch: "Chicken curry",
      snack: "Smoothie bowl",
      dinner: "Grilled prawns",
    },
  },
  {
    day: "Sunday",
    veg: {
      breakfast: "Smoothie bowl",
      lunch: "Veg biryani",
      snack: "Juice",
      dinner: "Mixed veg soup",
    },
    nonveg: {
      breakfast: "Egg omelette",
      lunch: "Fish biryani",
      snack: "Chicken salad",
      dinner: "Chicken stew",
    },
  },
];

/* -----------------------------------------------------
   DIET RECOMMENDATIONS
------------------------------------------------------*/

function generateDietRecommendations(skinType = "", analysis = {}) {
  const s = (skinType || "").toLowerCase().trim();
  const recs = [];

  // UNIVERSAL
  recs.push({
    title: "Hydration",
    details: "Drink 2–3L water/day. Supports barrier function.",
    dishes: ["Coconut water", "Detox lemon water", "Cucumber mint water"],
  });

  recs.push({
    title: "Antioxidant foods",
    details: "Leafy greens, berries, carrots, tomatoes, citrus fruits.",
    dishes: ["Spinach dal", "Carrot beetroot juice", "Tomato soup", "Mixed veg salad"],
  });

  recs.push({
    title: "Omega-3 fats",
    details: "Chia seeds, flaxseeds, fatty fish, walnuts.",
    dishes: ["Flaxseed chutney", "Walnut oatmeal", "Chia pudding", "Grilled fish (non-veg)"],
  });

  // SKIN-TYPE SPECIFIC
  if (s === "dry") {
    recs.push({
      title: "Healthy fats",
      details: "Avocado, nuts, seeds, olive oil.",
      dishes: ["Avocado toast", "Peanut chikki", "Nuts bowl", "Olive oil stir-fry veggies"],
    });
  }

  if (s === "oily") {
    recs.push({
      title: "Low GI foods",
      details: "Whole grains, avoid high sugar.",
      dishes: ["Millet upma", "Brown rice bowl", "Ragi dosa"],
    });
  }

  if (s === "combination") {
    recs.push({
      title: "Balanced meals",
      details: "Moderate carbs + fats + proteins.",
      dishes: ["Dal + rice + veg", "Egg + roti + salad", "Curd rice + sprouts"],
    });
  }

  if (s === "sensitive") {
    recs.push({
      title: "Soothing foods",
      details: "Mild turmeric, spinach, omega-3 rich foods.",
      dishes: ["Haldi milk", "Spinach soup", "Pumpkin soup", "Walnut smoothie"],
    });
  }

  // FALLBACK (NORMAL SKIN)
  if (!["dry", "oily", "combination", "sensitive"].includes(s)) {
    recs.push({
      title: "Balanced & versatile diet",
      details:
        "Moderate carbs, proteins, healthy fats, fruits & vegetables. Suitable for normal skin.",
      dishes: ["Oats porridge", "Grilled chicken", "Quinoa salad", "Fruit smoothie"],
    });
  }

  return recs;
}

/* -----------------------------------------------------
   MAIN COMPONENT
------------------------------------------------------*/

export default function HealthyDiet() {
  const location = useLocation();
  const navigate = useNavigate();
  const { analysis = {}, skinType = "" } = location.state || {};

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [showWeekly, setShowWeekly] = useState(false);
  const skin = skinType?.toLowerCase();

  let weeklyPlan =
    skin === "dry"
      ? weeklyPlanDry
      : skin === "oily"
      ? weeklyPlanOily
      : skin === "combination"
      ? weeklyPlanCombination
      : skin === "sensitive"
      ? weeklyPlanSensitive
      : weeklyPlanNormal; // <-- DEFAULT NORMAL SKIN PLAN

  const recommendations = generateDietRecommendations(skinType, analysis);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-yellow-50 flex justify-center">
      <div className="max-w-2xl w-full bg-white/90 p-8 rounded-3xl shadow-2xl">
        <h1 className="text-3xl font-bold text-emerald-700 mb-2">
          Healthy Diet Recommendations 🥗
        </h1>

        <p className="text-gray-700 mb-6">
          Based on skin type: <strong>{skinType || "Normal"}</strong>
        </p>

        {/* RECOMMENDATIONS */}
        <div className="space-y-4 mb-8">
          {recommendations.map((r, idx) => (
            <div key={idx} className="p-4 rounded-xl border bg-gray-50">
              <h3 className="font-semibold">{r.title}</h3>
              <p className="text-sm text-gray-700">{r.details}</p>

              {r.dishes && (
                <ul className="mt-2 text-sm text-gray-700 list-disc ml-5">
                  {r.dishes.map((dish, i) => (
                    <li key={i}>{dish}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* WEEKLY PLAN BUTTON */}
        <button
          onClick={() => setShowWeekly(!showWeekly)}
          className="w-full py-3 mb-6 rounded-full bg-emerald-600 text-white font-semibold"
        >
          {showWeekly ? "Hide Weekly Plan" : "Show Weekly Meal Plan 🍽️"}
        </button>

        {/* WEEKLY PLAN */}
        {showWeekly && (
          <div className="space-y-6">
            {weeklyPlan.map((d, idx) => (
              <div key={idx} className="p-5 rounded-2xl border bg-white shadow">
                <h2 className="text-xl font-bold text-emerald-700 mb-3">{d.day}</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2 text-green-600">VEG OPTION</h3>
                    <p>🍽️ Breakfast: {d.veg.breakfast}</p>
                    <p>🍛 Lunch: {d.veg.lunch}</p>
                    <p>🥤 Snack: {d.veg.snack}</p>
                    <p>🌙 Dinner: {d.veg.dinner}</p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2 text-red-600">NON-VEG OPTION</h3>
                    <p>🍳 Breakfast: {d.nonveg.breakfast}</p>
                    <p>🍗 Lunch: {d.nonveg.lunch}</p>
                    <p>🥛 Snack: {d.nonveg.snack}</p>
                    <p>🍤 Dinner: {d.nonveg.dinner}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-8 flex gap-3">
          <button
            onClick={() => navigate("/skincare", { state: { analysis, skinType } })}
            className="flex-1 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-500 text-white"
          >
            View Skincare
          </button>

          <button
            onClick={() => (window.location.href = "/")}
            className="py-3 px-4 rounded-full bg-gray-600 text-white"
          >
            Start Again
          </button>
        </div>
      </div>
    </div>
  );
}
