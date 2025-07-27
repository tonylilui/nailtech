import React, { useState } from "react";
import nailDesigns from "../data";
import DesignModal from "./DesignModal";
import "../App.css";

const Gallery = () => {
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [filter, setFilter] = useState("All");
  const categories = [
    "All",
    ...Array.from(new Set(nailDesigns.map(d => d.category)))
  ];

  const filteredDesigns =
    filter === "All"
      ? nailDesigns
      : nailDesigns.filter((d) => d.category === filter);

  return (
    <div className="gallery-container">
      <h2>Choose Your Nail Design</h2>
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn${filter === cat ? " active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="gallery-grid">
        {filteredDesigns.map((design) => (
          <div
            key={design.id}
            className="design-card"
            onClick={() => setSelectedDesign(design)}
          >
            <img src={design.image} alt={design.name} className="design-image" />
            <h3>{design.name}</h3>
            <p>{design.price}</p>
            <p className="design-slogan">{design.slogan}</p>
          </div>
        ))}
      </div>
      {selectedDesign && (
        <DesignModal
          design={selectedDesign}
          onClose={() => setSelectedDesign(null)}
        />
      )}
    </div>
  );
};

export default Gallery; 