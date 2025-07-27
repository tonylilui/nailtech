import React from "react";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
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
