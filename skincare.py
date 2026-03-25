from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def generate_routine(skin_type, acne, pigmentation, dryness):
    morning = []
    night = []

    # Normalize inputs
    skin_type = (skin_type or "").lower().strip()
    acne = (acne or "").lower().strip()
    pigmentation = (pigmentation or "").lower().strip()
    dryness = (dryness or "").lower().strip()

    # ---------------------------
    # Base routine by skin type
    # ---------------------------
    if skin_type == "dry":
        morning.extend(["Hydrating Cleanser", "Moisturizing Day Cream", "Sunscreen"])
        night.extend(["Hydrating Cleanser", "Night Moisturizer"])
    elif skin_type == "oily":
        morning.extend(["Foaming Cleanser", "Oil-Free Moisturizer", "Sunscreen"])
        night.extend(["Foaming Cleanser", "Oil-Control Night Gel"])
    elif skin_type == "combination":
        morning.extend(["Gentle Cleanser", "Light Moisturizer", "Sunscreen"])
        night.extend(["Gentle Cleanser", "Balancing Night Cream"])
    elif skin_type == "sensitive":
        morning.extend(["Sensitive Skin Cleanser", "Calming Moisturizer", "Mineral Sunscreen"])
        night.extend(["Sensitive Skin Cleanser", "Soothing Night Cream"])
    else:
        morning.extend(["Gentle Cleanser", "Moisturizer", "Sunscreen"])
        night.extend(["Gentle Cleanser", "Night Cream"])

    # ---------------------------
    # ACNE PRODUCTS (night)
    # ---------------------------
    if acne:
        if "mild" in acne:
            night.append("Acne Treatment: BHA 2% (use 3× weekly)")
        elif "moderate" in acne:
            night.append("Acne Treatment: Salicylic Acid 2% (night)")
        elif "severe" in acne:
            night.append("Acne Treatment: Adapalene 0.1% (night, start 2× weekly)")

    # ---------------------------
    # PIGMENTATION PRODUCTS
    # ---------------------------
    if pigmentation:
        if "minor" in pigmentation:
            morning.append("Pigmentation Treatment: Vitamin C 10%")
        elif "medium" in pigmentation:
            night.append("Pigmentation Treatment: Alpha Arbutin 2%")
        elif "severe" in pigmentation:
            night.append("Pigmentation Treatment: Niacinamide + Tranexamic Acid")

    # ---------------------------
    # DRYNESS BOOST
    # ---------------------------
    if dryness:
        if "dry" in dryness:
            morning.append("Hydrating Toner (extra boost)")
        elif "oily" in dryness:
            morning.append("Oil-Free Gel Moisturizer (boost)")

    return {"morning": morning, "night": night}

@app.route("/skincare", methods=["POST"])
def skincare():
    data = request.json
    skin_type = data.get("skinType", "")
    acne = data.get("acne", "")
    pigmentation = data.get("pigmentation", "")
    dryness = data.get("dryness", "")

    try:
        routine = generate_routine(skin_type, acne, pigmentation, dryness)
        return jsonify(routine)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5001, debug=True)
