import React from 'react';
import GameCard from './GameCard';
import './GameGrid.css';

export default function GameGrid({ games }) {
  return (
    <div className="game-grid-section">
      <div className="grid-header">
        <h2 className="grid-title">Your Recommendations</h2>
        <span className="grid-count">{games.length} games found</span>
      </div>
      <div className="game-grid">
        {games.map((game, i) => (
          <GameCard key={i} game={game} index={i} />
        ))}
      </div>
    </div>
  );
}
