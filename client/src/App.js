import React, { useState } from 'react';
import { ApiKeyProvider } from './context/ApiKeyContext';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import GameGrid from './components/GameGrid';
import History from './components/History';
import ApiKeyModal from './components/ApiKeyModal';
import './App.css';

export default function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [view, setView] = useState('search'); // 'search' | 'history'
  const [showKeyModal, setShowKeyModal] = useState(false);

  return (
    <ApiKeyProvider>
      <div className="app">
        <Header view={view} setView={setView} onKeyClick={() => setShowKeyModal(true)} />

        <main className="main">
          {view === 'search' ? (
            <>
              <SearchForm
                setGames={setGames}
                setLoading={setLoading}
                setError={setError}
                loading={loading}
              />
              {error && <div className="error-banner">{error}</div>}
              {loading && <LoadingState />}
              {!loading && games.length > 0 && <GameGrid games={games} />}
              {!loading && games.length === 0 && !error && <EmptyState />}
            </>
          ) : (
            <History />
          )}
        </main>

        {showKeyModal && <ApiKeyModal onClose={() => setShowKeyModal(false)} />}
      </div>
    </ApiKeyProvider>
  );
}

function LoadingState() {
  return (
    <div className="loading-state">
      <div className="loading-spinner" />
      <p>Consulting the game oracle...</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">🎮</div>
      <h2>Tell me what you want to play</h2>
      <p>Describe your mood, favorite games, or what kind of experience you're after</p>
    </div>
  );
}
