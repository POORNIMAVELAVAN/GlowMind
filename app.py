from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
import base64

app = Flask(__name__)
CORS(app)

# 🧠 Simple Skin Analysis using OpenCV
def analyze_skin(image_bytes):
    # Convert image bytes → NumPy array
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

    # Resize for speed
    img = cv2.resize(img, (256, 256))

    # Convert to HSV for tone detection
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

    # Average color values
    avg_color = np.mean(hsv, axis=(0, 1))
    hue, sat, val = avg_color

    # 🎨 Estimate skin tone
    if hue < 15:
        skin_tone = "Warm Beige"
    elif hue < 25:
        skin_tone = "Golden Tan"
    else:
        skin_tone = "Cool Ivory"

    # 🩷 Estimate dryness by brightness
    dryness = "Very dry" if val < 90 else "Normal" if val < 180 else "Oily"

    # 🩶 Acne detection (simple red spot detector)
    img_hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    lower_red = np.array([0, 70, 50])
    upper_red = np.array([10, 255, 255])
    mask = cv2.inRange(img_hsv, lower_red, upper_red)
    acne_pixels = cv2.countNonZero(mask)
    acne = "Moderate acne" if acne_pixels > 500 else "Mild acne" if acne_pixels > 100 else "No acne"

    # 🌿 Pigmentation (dark patches)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    dark_pixels = np.sum(gray < 50)
    pigmentation = "Medium spots" if dark_pixels > 800 else "Minor spots" if dark_pixels > 300 else "None"

    # ✨ Texture roughness (edge detection)
    edges = cv2.Canny(gray, 50, 150)
    edge_density = np.mean(edges)
    texture = "Rough" if edge_density > 30 else "Slightly rough" if edge_density > 10 else "Smooth"

    return {
        "skinTone": skin_tone,
        "dryness": dryness,
        "acne": acne,
        "pigmentation": pigmentation,
        "texture": texture
    }

@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image uploaded"}), 400

        file = request.files["image"]
        image_bytes = file.read()

        result = analyze_skin(image_bytes)
        return jsonify(result)

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({"error": "Failed to analyze image"}), 500


if __name__ == "__main__":
    app.run(port=5000)
