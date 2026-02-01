// SoldierCard.jsx
import React from 'react';
import './App.css'; // Make sure to import the CSS file

const SoldierCard = ({ soldier }) => {
  return (
    <div className="soldier-card">
      <div className="card-inner">
        <img src={soldier.image} alt={soldier.name} className="soldier-img" />
        <div className="power-badge">PL: {soldier.powerLevel}</div>
        <h3>{soldier.name}</h3>
        <p className="rank">{soldier.rank}</p>
        <div className="skills-container">
          {soldier.skills.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))}
        </div>
        <p className="location">📍 {soldier.location}</p>
        {/* The phone link code has been removed for safety */}
      </div>
    </div>
  );
};

export default SoldierCard;