import React, { useState } from "react";
import nailDesigns from "../data";
import DesignModal from "./DesignModal";
import "../App.css";

const Gallery = () => {
  const [selectedDesign, setSelectedDesign] = useState(null);
  // Placeholder for future filter state
  const [filter, setFilter] = useState("All");
  const categories = ["All", "French", "Ombre", "Art", "Glitter", "Matte", "Geometric", "Jewel", "Pastel", "Animal"];

  // For now, all designs are shown; filtering can be added later
  const filteredDesigns = nailDesigns;

  return (
    <div className="gallery-container">
      <h2>Choose Your Nail Design</h2>
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn${filter === cat ? " active" : ""}`}
            onClick={() => setFilter(cat)}
            disabled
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