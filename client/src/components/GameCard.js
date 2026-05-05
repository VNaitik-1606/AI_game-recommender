import React, { useState } from 'react';
import './GameCard.css';

const GENRE_COLORS = {
  RPG: '#a78bfa',
  FPS: '#f87171',
  Strategy: '#60a5fa',
  Adventure: '#34d399',
  Platformer: '#fbbf24',
  Horror: '#f472b6',
  Sports: '#38bdf8',
  Simulation: '#a3e635',
  Fighting: '#fb923c',
  Puzzle: '#e879f9',
};

const PLATFORM_ICONS = {
  PC: '🖥',
  PS5: '🎮',
  Xbox: '🟢',
  'Nintendo Switch': '🕹',
  Mobile: '📱',
  'Multi-platform': '🌐',
};

export default function GameCard({ game, index }) {
  const [expanded, setExpanded] = useState(false);
  const genreColor = GENRE_COLORS[game.genre] || '#8888a8';
  const platformIcon = PLATFORM_ICONS[game.platform] || '🎮';
  const ratingNum = parseFloat(game.rating);

  return (
    <div
      className="game-card"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="card-top">
        <div className="card-rank">#{index + 1}</div>
        <div className="card-badges">
          <span className="badge genre-badge" style={{ color: genreColor, borderColor: genreColor + '44', background: genreColor + '14' }}>
            {game.genre}
          </span>
          <span className="badge platform-badge">
            {platformIcon} {game.platform}
          </span>
        </div>
      </div>

      <h3 className="card-title">{game.title}</h3>

      <p className="card-description">{game.description}</p>

      <div className={`card-why ${expanded ? 'visible' : ''}`}>
        <div className="why-label">Why for you</div>
        <p>{game.whyRecommended}</p>
      </div>

      <div className="card-footer">
        <div className="rating">
          <RatingBar value={ratingNum} />
          <span className="rating-text">{game.rating}</span>
        </div>
        <button className="expand-btn" onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}>
          {expanded ? '▲ Less' : '▼ Why?'}
        </button>
      </div>
    </div>
  );
}

function RatingBar({ value }) {
  const pct = isNaN(value) ? 0 : (value / 10) * 100;
  return (
    <div className="rating-bar">
      <div className="rating-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
