// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";

// dotenv.config();
// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // MongoDB Connection
// mongoose
//   .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Error:", err));

// // User Schema
// const userSchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, unique: true },
//   password: String,
// });

// const User = mongoose.model("User", userSchema);

// // Signup Route
// app.post("/signup", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // hash password
//     const bcrypt = await import("bcryptjs");
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({ name, email, password: hashedPassword });
//     await newUser.save();

//     res.json({ message: "✅ User registered successfully" });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Login Route
// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const bcrypt = await import("bcryptjs");

//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ error: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ error: "Invalid password" });

//     res.json({ message: "✅ Login successful", user });
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


// imporant

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const authRoutes = require("./routes/auth");

// const app = express();
// app.use(express.json());
// app.use(cors());

// // MongoDB Connection
// mongoose.connect("mongodb://127.0.0.1:27017/authDB", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("✅ MongoDB Connected"))
// .catch((err) => console.log("❌ DB Error: ", err));

// // Routes
// app.use("/api/auth", authRoutes);

// app.listen(5000, () => console.log("🚀 Server running on port 5000"));






const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/auth");
const feedbackRoutes = require("./routes/feedback"); // ✅ Import feedback routes

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/authDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ DB Error: ", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes); // ✅ Mount feedback routes

// Start Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));










// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");

// // Import Routes
// const authRoutes = require("./routes/auth");
// const feedbackRoutes = require("./routes/feedback");

// const app = express();

// // Middleware
// app.use(express.json());
// app.use(cors());

// // MongoDB Connection
// mongoose.connect("mongodb://127.0.0.1:27017/authDB", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ DB Connection Error:", err));

// // Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/feedback", feedbackRoutes);

// // Base route (optional, just for testing)
// app.get("/", (req, res) => {
//   res.send("🚀 API is running...");
// });

// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
