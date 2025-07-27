import React from "react";
import { InlineWidget } from "react-calendly";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const calendlyUrl = "https://calendly.com/tony-lilui416/nailtech"; // Replace with your actual link

function Booking() {
  return (
    <div style={{ minHeight: 700, maxWidth: 600, margin: "2rem auto", background: "#fff", borderRadius: 16, boxShadow: "0 2px 16px rgba(200,24,91,0.08)", padding: 24 }}>
      <h2 style={{ textAlign: "center", color: "#c2185b" }}>Book Your Appointment</h2>
      <InlineWidget url={calendlyUrl} styles={{ height: 600 }} />
    </div>
  );
}

export default Booking; 