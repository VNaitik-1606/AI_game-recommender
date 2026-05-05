import React from 'react';
import './Header.css';

export default function Header({ view, setView, onKeyClick }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">GAMEMIND</span>
          <span className="logo-tag">AI</span>
        </div>

        <nav className="nav">
          <button
            className={`nav-btn ${view === 'search' ? 'active' : ''}`}
            onClick={() => setView('search')}
          >
            Discover
          </button>
          <button
            className={`nav-btn ${view === 'history' ? 'active' : ''}`}
            onClick={() => setView('history')}
          >
            History
          </button>
        </nav>

        <button className="key-btn" onClick={onKeyClick} title="Set API Key">
          <span>🔑</span> API Key
        </button>
      </div>
    </header>
  );
}
