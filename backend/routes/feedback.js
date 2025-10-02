// import express from "express";
// import Feedback from "../models/Feedback.js";

// const router = express.Router();

// // Save feedback
// router.post("/", async (req, res) => {
//   try {
//     const { name, email, message } = req.body;
//     const newFeedback = new Feedback({ name, email, message });
//     await newFeedback.save();
//     res.status(201).json({ message: "Feedback submitted successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: "Error saving feedback" });
//   }
// });

// // Fetch all feedback
// router.get("/", async (req, res) => {
//   try {
//     const feedbacks = await Feedback.find().sort({ createdAt: -1 });
//     res.json(feedbacks);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching feedback" });
//   }
// });

// export default router;







// import express from "express";
// import Feedback from "../models/Feedback.js";

// const router = express.Router();

// // Save feedback
// router.post("/", async (req, res) => {
//   try {
//     const { name, email, message } = req.body;
//     const newFeedback = new Feedback({ name, email, message });
//     await newFeedback.save();
//     res.status(201).json({ message: "Feedback submitted successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: "Error saving feedback" });
//   }
// });

// // Fetch all feedback
// router.get("/", async (req, res) => {
//   try {
//     const feedbacks = await Feedback.find().sort({ createdAt: -1 });
//     res.json(feedbacks);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching feedback" });
//   }
// });

// export default router;










const express = require("express");
const Feedback = require("../models/Feedback");

const router = express.Router();

// Save feedback
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newFeedback = new Feedback({ name, email, message });
    await newFeedback.save();

    res.status(201).json({ message: "✅ Feedback submitted successfully!" });
  } catch (err) {
    console.error("❌ Error saving feedback:", err);
    res.status(500).json({ message: "Error saving feedback" });
  }
});

// Fetch all feedback
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    console.error("❌ Error fetching feedback:", err);
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

module.exports = router;
