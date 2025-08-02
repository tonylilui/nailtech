import React from "react";
import "../App.css";

const DesignModal = ({ design, onClose }) => {
  if (!design) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        <img src={design.image} alt={design.name} className="modal-image" />
        <h2>{design.name}</h2>
        <p>{design.description}</p>
        <p className="modal-price">{design.price}</p>
        <a
          href={`/book`}
          className="book-btn"
        >
          Book this style {design.name}
        </a>
      </div>
    </div>
  );
};

export default DesignModal; 