import express from "express";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Multer setup to handle uploaded images
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    // ✅ Check if image was uploaded
    if (!req.file) {
      console.error("❌ No file received in request.");
      return res.status(400).json({ error: "No image uploaded" });
    }

    console.log("✅ Image received successfully!");

    // 💡 Simulated AI skin analysis result
    const analysis = {
      skinTone: ["Warm Beige", "Cool Ivory", "Olive"][Math.floor(Math.random() * 3)],
      acne: ["No acne", "Mild acne", "Moderate acne"][Math.floor(Math.random() * 3)],
      dryness: ["Normal", "Slight dryness", "Very dry"][Math.floor(Math.random() * 3)],
      pigmentation: ["None", "Minor spots", "Medium spots"][Math.floor(Math.random() * 3)],
      texture: ["Smooth", "Slightly rough", "Rough"][Math.floor(Math.random() * 3)],
    };

    res.json(analysis);
  } catch (err) {
    console.error("❌ Error analyzing image:", err);
    res.status(500).json({ error: "Failed to analyze skin" });
  }
});

app.listen(5000, () => console.log("✨ Server running on port 5000"));
