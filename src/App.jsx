
// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Feedback from "./pages/Feedback";
import Review from "./pages/Review";
import About from "./pages/About";
import Scan from "./pages/Scan";
// ✅ Import About Page

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />   {/* ✅ Fixed About Route */}
        <Route path="/scan" element={<Scan />} />
        {/* <Route path="/scan" element={<h1 className="p-6">Scan Your Page</h1>} /> */}
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/review" element={<Review />} />
        <Route path="/" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;



