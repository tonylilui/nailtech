import React from "react";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function AnimatedBackground() {
  return (
    <svg className="animated-bg" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="1200" cy="100" rx="320" ry="120" fill="#f8e1ec" fillOpacity="0.45">
        <animate attributeName="cy" values="100;130;100" dur="7s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="300" cy="800" rx="260" ry="90" fill="#c2185b" fillOpacity="0.08">
        <animate attributeName="cy" values="800;780;800" dur="8s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="900" cy="600" rx="180" ry="60" fill="#f3c6d3" fillOpacity="0.18">
        <animate attributeName="cy" values="600;630;600" dur="6s" repeatCount="indefinite" />
      </ellipse>
    </svg>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AnimatedBackground />
        <header className="app-header">
          <h1>Nail Tech Designs</h1>
          <nav style={{ marginTop: 12 }}>
            <Link to="/" className="nav-btn">Gallery</Link>
            <Link to="/book" className="nav-btn">Book Now</Link>
          </nav>
        </header>
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/book" element={<Booking />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
