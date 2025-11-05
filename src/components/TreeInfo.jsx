import React from 'react';
import './TreeInfo.css';

const TreeInfo = ({ tree, onClose }) => {
  if (!tree) return null;

  return (
    <div className="tree-info">
      <div className="tree-info-header">
        <h2>{tree.name}</h2>
        <button className="close-button" onClick={onClose} aria-label="Close">
          &times;
        </button>
      </div>
      <div className="tree-info-content">
        <div className="info-section">
          <h3>Scientific Name</h3>
          <p className="scientific-name">{tree.scientificName}</p>
        </div>
        <div className="info-section">
          <h3>Continent</h3>
          <p>{tree.continent}</p>
        </div>
        <div className="info-section">
          <h3>Description</h3>
          <p>{tree.description}</p>
        </div>
        <div className="info-section">
          <h3>Habitat</h3>
          <p>{tree.habitat}</p>
        </div>
      </div>
    </div>
  );
};

export default TreeInfo;
