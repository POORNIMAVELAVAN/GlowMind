from flask import Flask, request, jsonify
import cv2
import numpy as np
from PIL import Image
import io

app = Flask(__name__)

# Use OpenCV's prebuilt Haar cascade (should be included in opencv-python)
face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")

def bgr_to_hex(bgr):
    b, g, r = int(bgr[0]), int(bgr[1]), int(bgr[2])
    return "#{:02x}{:02x}{:02x}".format(r, g, b)

def analyze_acne_and_pigmentation(face_roi):
    """Return acne_count and pigmentation_count using simple color thresholds."""
    # convert to HSV for better color thresholds
    hsv = cv2.cvtColor(face_roi, cv2.COLOR_BGR2HSV)
    h, s, v = cv2.split(hsv)

    # --- Acne/red-spot detection ---
    # Red-ish spots have high V and either low H around red or high saturation.
    lower_red1 = np.array([0, 40, 60])
    upper_red1 = np.array([10, 255, 255])
    lower_red2 = np.array([160, 40, 60])
    upper_red2 = np.array([180, 255, 255])
    mask1 = cv2.inRange(hsv, lower_red1, upper_red1)
    mask2 = cv2.inRange(hsv, lower_red2, upper_red2)
    red_mask = cv2.bitwise_or(mask1, mask2)
    # remove small noise
    red_mask = cv2.medianBlur(red_mask, 5)
    contours, _ = cv2.findContours(red_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    acne_spots = [c for c in contours if cv2.contourArea(c) > 30]  # filter tiny specks
    acne_count = len(acne_spots)

    # --- Pigmentation/dark-spot detection ---
    # Dark spots: low V (value) in HSV
    dark_mask = cv2.inRange(hsv, np.array([0,0,0]), np.array([180,60,80]))
    dark_mask = cv2.medianBlur(dark_mask, 5)
    contours_d, _ = cv2.findContours(dark_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    pig_spots = [c for c in contours_d if cv2.contourArea(c) > 50]
    pigmentation_count = len(pig_spots)

    return acne_count, pigmentation_count, red_mask, dark_mask

def texture_score(face_gray):
    """Compute a simple texture roughness score using Laplacian variance."""
    lap = cv2.Laplacian(face_gray, cv2.CV_64F)
    var = lap.var()
    # higher variance = rougher / more texture
    return var

@app.route("/analyze", methods=["POST"])
def analyze():
    try:
        if "image" not in request.files:
            return jsonify({"error": "No image part in request"}), 400

        file = request.files["image"]
        img_bytes = file.read()
        img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
        open_cv_image = np.array(img)[:, :, ::-1].copy()  # PIL RGB -> BGR

        gray = cv2.cvtColor(open_cv_image, cv2.COLOR_BGR2GRAY)

        # Detect faces
        faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=5, minSize=(60,60))
        if len(faces) == 0:
            return jsonify({"error": "No face detected"}), 400

        # For simplicity take the largest detected face
        faces = sorted(faces, key=lambda r: r[2]*r[3], reverse=True)
        (x, y, w, h) = faces[0]
        # expand box slightly
        pad_w = int(0.12 * w)
        pad_h = int(0.12 * h)
        x1 = max(0, x - pad_w)
        y1 = max(0, y - pad_h)
        x2 = min(open_cv_image.shape[1], x + w + pad_w)
        y2 = min(open_cv_image.shape[0], y + h + pad_h)
        face_roi = open_cv_image[y1:y2, x1:x2]

        # Compute average skin color (BGR)
        avg_color = cv2.mean(face_roi)[:3]  # B,G,R
        skin_hex = bgr_to_hex(avg_color)

        # Acne and pigmentation heuristics
        acne_count, pigmentation_count, red_mask, dark_mask = analyze_acne_and_pigmentation(face_roi)

        # Texture: variance of Laplacian on grayscale face
        face_gray = cv2.cvtColor(face_roi, cv2.COLOR_BGR2GRAY)
        tex_score = texture_score(face_gray)

        # Map heuristics to human labels
        if acne_count == 0:
            acne_label = "No acne detected"
        elif acne_count < 4:
            acne_label = "Mild acne"
        elif acne_count < 10:
            acne_label = "Moderate acne"
        else:
            acne_label = "Severe acne"

        if pigmentation_count == 0:
            pig_label = "No pigmentation"
        elif pigmentation_count < 4:
            pig_label = "Minor pigmentation"
        else:
            pig_label = "Noticeable pigmentation"

        # dryness heuristic: low average saturation might imply dryness (very rough heuristic)
        hsv = cv2.cvtColor(face_roi, cv2.COLOR_BGR2HSV)
        avg_saturation = np.mean(hsv[:,:,1])
        if avg_saturation < 33:
            dryness_label = "Dry tendency"
        elif avg_saturation < 80:
            dryness_label = "Normal"
        else:
            dryness_label = "Oily tendency"

        # texture label from tex_score (thresholds are heuristic; adjust later)
        if tex_score < 40:
            texture_label = "Smooth"
        elif tex_score < 120:
            texture_label = "Slightly rough"
        else:
            texture_label = "Rough"

        result = {
            "skinTone": skin_hex,
            "acne": acne_label,
            "acne_count": acne_count,
            "dryness": dryness_label,
            "pigmentation": pig_label,
            "pigmentation_count": pigmentation_count,
            "texture": texture_label,
            "texture_score": float(tex_score)
        }

        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
