import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ResumeButton from "./components/ResumeButton";

// Pages
import Home from "./pages/Home";
import Works from "./pages/Works";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Global Particles Background simulation placeholder/canvas */}
        <div className="particles-container" id="bg-canvas-container" />

        {/* Global Nav & Sidebars */}
        <Navbar />
        <Sidebar />
        
        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/myworks" element={<Works />} />
        </Routes>

        {/* Floating Actions */}
        <ResumeButton />
      </div>
    </Router>
  );
}
