// import { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css";
// import SignUp from "../pages/SignUp";
// import Login from "../pages/Login";

// export default function Navbar() {
//   const [showSignup, setShowSignup] = useState(false);
//   const [showLogin, setShowLogin] = useState(false);

//   return (
//     <>
//       <nav className="navbar">
//         {/* Left Side - Logo */}
//         <div className="navbar-left">
//           <img src="/logo.png" alt="Logo" className="navbar-logo" />
//           <h1 className="navbar-title">FaceEmotion</h1>
//         </div>

//         {/* Center Links */}
//         <div className="navbar-links">
//           <Link to="/about">About Us</Link>
//           <Link to="/scan">Scan You</Link>
//           <Link to="/feedback">Feedback</Link>
//         </div>

//         {/* Right Side - Search + Buttons */}
//         <div className="navbar-right">
//           <input type="text" placeholder="Search..." className="navbar-search" />
//           <button
//             className="navbar-btn signup-btn"
//             onClick={() => setShowSignup(true)}
//           >
//             Sign Up
//           </button>
//           <button
//             className="navbar-btn login-btn"
//             onClick={() => setShowLogin(true)}
//           >
//             Login
//           </button>
//         </div>
//       </nav>

//       {/* SignUp Popup */}
//       {showSignup && (
//         <div className="popup-overlay">
//           <div className="popup-content">
//             <button className="close-btn" onClick={() => setShowSignup(false)}>
//               ✖
//             </button>
//             <SignUp />
//           </div>
//         </div>
//       )}

//       {/* Login Popup */}
//       {showLogin && (
//         <div className="popup-overlay">
//           <div className="popup-content">
//             <button className="close-btn" onClick={() => setShowLogin(false)}>
//               ✖
//             </button>
//             <Login />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }







import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import SignUp from "../pages/SignUp";
import Login from "../pages/Login";



export default function Navbar() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="navbar">
        {/* Left Side - Logo */}
        <div className="navbar-left">
          <img src='logo.jpg' alt="Logo" className="navbar-logo" />
          <h1 className="navbar-title">FaceEmotion</h1>
        </div>

        {/* Center Links */}
        <div className="navbar-links">
          <Link to="/about">About Us</Link>
          <Link to="/scan">Scan You</Link>
          <Link to="/feedback">Feedback</Link>
          <Link to="/review">Review</Link>   {/* ✅ New Review Link */}
        </div>

        {/* Right Side - Search + Buttons */}
        <div className="navbar-right">
          {/* <input type="text" placeholder="Search..." className="navbar-search" /> */}
          <button
            className="navbar-btn signup-btn"
            onClick={() => setShowSignup(true)}
          >
            Sign Up
          </button>
          <button
            className="navbar-btn login-btn"
            onClick={() => setShowLogin(true)}
          >
            Login
          </button>
        </div>
      </nav>

      {/* SignUp Popup */}
      {showSignup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="close-btn" onClick={() => setShowSignup(false)}>
              ✖
            </button>
            <SignUp />
          </div>
        </div>
      )}

      {/* Login Popup */}
      {showLogin && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="close-btn" onClick={() => setShowLogin(false)}>
              ✖
            </button>
            <Login />
          </div>
        </div>
      )}
    </>
  );
}
