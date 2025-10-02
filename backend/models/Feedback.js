// import mongoose from "mongoose";

// const feedbackSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true },
//     message: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Feedback", feedbackSchema);



// import mongoose from "mongoose";

// const feedbackSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: [true, "Name is required"],
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: [true, "Email is required"],
//       lowercase: true,
//       match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
//     },
//     message: {
//       type: String,
//       required: [true, "Message is required"],
//       trim: true,
//       minlength: [5, "Message must be at least 5 characters long"],
//     },
//   },
//   { timestamps: true }
// );

// // Prevent model overwrite error in watch mode
// export default mongoose.models.Feedback ||
//   mongoose.model("Feedback", feedbackSchema);




const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Feedback || mongoose.model("Feedback", feedbackSchema);
