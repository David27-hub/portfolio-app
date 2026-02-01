// App.jsx
import React from 'react';
import footSoldiersData from './data';
import SoldierCard from './SoldierCard'; // Ensure this matches your filename
import './App.css';
import './index.css';

function App() {
  return (
    <div className="app-layout">
      <h1>Anime Foot Soldiers</h1>
      <div className="soldiers-grid">
        {footSoldiersData.map((soldier) => (
          <SoldierCard key={soldier.id} soldier={soldier} />
        ))}
      </div>
    </div>
  );
}

export default App;