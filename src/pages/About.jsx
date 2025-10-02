// export default function About() {
//   return (
//     <div className="page">
//       <div>
//         <h1>About Us</h1>
//         <p>
//           This is a Facial Emotion Detection System using MERN + Python AI.
//           Our system detects emotions like Happy, Sad, Angry, Fear, Surprise and Neutral in real-time.
//         </p>
//       </div>
//     </div>
//   );
// }


// import React from "react";
// import "./About.css";

// const About = () => {
//   return (
//     <div className="about-container">
//       <div className="about-card">
//         <h1 className="about-title">About Us</h1>
//         <p className="about-text">
//           Welcome to our <strong>Facial Emotion Detection Website</strong>!  
//           This platform uses real-time AI-based face scanning to detect and
//           recognize emotions like <em>happiness, sadness, anger, surprise,
//           neutral, and fear</em>.  
//           Our goal is to make technology more human-aware and helpful in
//           understanding emotions better.
//         </p>
//       </div>

//       <div className="about-card">
//         <h2 className="about-subtitle">Our Pages</h2>
//         <ul className="about-list">
//           <li>
//             <strong>🔹 Feedback:</strong> Users can share their thoughts and
//             experiences about our website. All feedback is stored in the
//             database and displayed on the Review page.
//           </li>
//           <li>
//             <strong>🔹 Review:</strong> This page shows all user-submitted
//             feedback, so everyone can see reviews and suggestions from other
//             users.
//           </li>
//           <li>
//             <strong>🔹 Sign Up / Login:</strong> New users can create an account
//             and existing users can log in securely. Authentication is managed
//             with our backend and MongoDB.
//           </li>
//           <li>
//             <strong>🔹 Facial Emotion Detection:</strong> The core feature of our
//             website that scans a person in real time through a webcam and shows
//             their detected emotion instantly.
//           </li>
//         </ul>
//       </div>

//       <div className="about-card">
//         <h2 className="about-subtitle">Key Features</h2>
//         <ul className="about-list">
//           <li>✅ Real-time facial emotion detection using AI & Deep Learning</li>
//           <li>✅ User-friendly interface with secure login system</li>
//           <li>✅ Feedback system to collect user experiences</li>
//           <li>✅ Review page to display all feedback publicly</li>
//           <li>✅ Responsive design for mobile and desktop devices</li>
//         </ul>
//       </div>

//       <div className="about-card">
//         <h2 className="about-subtitle">Our Mission</h2>
//         <p className="about-text">
//           We aim to bring artificial intelligence closer to human emotions by
//           providing a simple yet powerful tool for emotion recognition.  
//           Whether for education, mental health support, or just curiosity—our
//           platform is here to make emotions visible and meaningful.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default About;


// import React from "react";
// import "./About.css";

// function About() {
//   return (
//     <div className="about-container">
//       <h1 className="about-title">About Us</h1>
//       <p className="about-text">
//         Welcome to our <strong>Facial Emotion Detection Website</strong>!  
//         This platform scans a person’s face in <b>real time</b> and detects
//         emotions like <i>happiness, sadness, anger, surprise, fear, and neutral</i>.
//       </p>

//       <div className="about-card">
//         <h2 className="about-subtitle">Our Pages</h2>
//         <ul className="about-list">
//           <li><b>Feedback:</b> Share your thoughts and experiences with us.</li>
//           <li><b>Review:</b> See what others think about our platform.</li>
//           <li><b>Sign Up / Login:</b> Create an account or log in securely.</li>
//           <li><b>Emotion Detection:</b> Scan faces in real time using AI.</li>
//         </ul>
//       </div>

//       <div className="about-card">
//         <h2 className="about-subtitle">Features</h2>
//         <ul className="about-list">
//           <li>✔ Real-time facial emotion detection</li>
//           <li>✔ Secure Sign Up / Login system</li>
//           <li>✔ Feedback & review system</li>
//           <li>✔ Simple and responsive design</li>
//         </ul>
//       </div>

//       <div className="about-card">
//         <h2 className="about-subtitle">Our Mission</h2>
//         <p className="about-text">
//           Our mission is to make technology more human-aware by recognizing
//           emotions. Whether for education, health, or fun—our platform helps
//           make emotions visible and meaningful.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default About;

import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">About Our Website</h1>
      <p className="about-intro">
        Our platform uses <strong>real-time facial emotion detection</strong> to scan a
        person’s face and analyze their emotional state instantly. We aim to
        provide users with a smooth, interactive, and engaging experience.
      </p>

      <div className="about-sections">
        <div className="about-card">
          <h2>😊 Real-Time Scan</h2>
          <p>
            With the help of AI and computer vision, our system scans your face
            through the webcam and detects emotions like <em>happy, sad, angry,
            surprised, and neutral</em> in real-time.
          </p>
        </div>

        <div className="about-card">
          <h2>📝 Feedback</h2>
          <p>
            Share your thoughts and suggestions with us through the feedback
            form. Your opinions help us improve and bring you a better
            experience.
          </p>
        </div>

        <div className="about-card">
          <h2>⭐ Reviews</h2>
          <p>
            Read what other users think about our platform or leave your own
            review to help new users understand our features.
          </p>
        </div>

        <div className="about-card">
          <h2>🔐 Sign Up / Login</h2>
          <p>
            Create an account to save your data securely. You can log in anytime
            to access scanning results, give reviews, and more.
          </p>
        </div>
      </div>

      <footer className="about-footer">
        <p>🚀 Built with MERN Stack | Emotion Detection Powered by AI</p>
      </footer>
    </div>
  );
}

export default About;


