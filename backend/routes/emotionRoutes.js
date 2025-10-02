// const express = require("express");
// const multer = require("multer");
// const axios = require("axios");
// const EmotionResult = require("../models/EmotionResult");

// const router = express.Router();

// // Multer setup
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });
// const upload = multer({ storage });

// // Route: Upload + send to Python FastAPI
// router.post("/detect", upload.single("image"), async (req, res) => {
//   try {
//     const filePath = req.file.path;

//     const response = await axios.post("http://127.0.0.1:8000/scan", {
//       image_path: filePath,
//     });

//     const { emotion, suggestion } = response.data;

//     const result = new EmotionResult({
//       imagePath: filePath,
//       emotion,
//       suggestion,
//     });
//     await result.save();

//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Detection failed" });
//   }
// });

// module.exports = router;








const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

const router = express.Router();

// Multer setup - saves files in uploads/
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Route: Upload + forward to FastAPI
router.post("/detect", upload.single("image"), async (req, res) => {
  try {
    const filePath = req.file.path;

    // Forward image file to FastAPI
    const formData = new FormData();
    formData.append("file", fs.createReadStream(filePath));

    const response = await axios.post("http://127.0.0.1:8000/scan", formData, {
      headers: formData.getHeaders(),
    });

    // Destructure FastAPI response
    const { emotion, suggestion } = response.data;

    // Send response to frontend
    res.json({
      emotion,
      suggestion,
      imagePath: filePath,
    });
  } catch (err) {
    console.error("Detection error:", err.message);
    res.status(500).json({ error: "Detection failed" });
  }
});

module.exports = router;
