import React, { useState } from 'react';
import axios from 'axios';
import { useApiKey } from '../context/ApiKeyContext';
import './SearchForm.css';

const GENRES = ['RPG', 'FPS', 'Strategy', 'Adventure', 'Platformer', 'Horror', 'Sports', 'Simulation', 'Fighting', 'Puzzle'];
const PLATFORMS = ['PC', 'PS5', 'Xbox', 'Nintendo Switch', 'Mobile'];
const MOODS = ['🔥 Hyped', '😌 Chill', '🧠 Challenge', '📖 Story', '👥 Multiplayer', '🎯 Competitive'];
const PLAYTIMES = ['< 1 hour', '1-3 hours', '3-6 hours', '6+ hours'];

export default function SearchForm({ setGames, setLoading, setError, loading }) {
  const { apiKey } = useApiKey();
  const [prompt, setPrompt] = useState('');
  const [genres, setGenres] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [mood, setMood] = useState('');
  const [playTime, setPlayTime] = useState('');

  const toggle = (arr, setArr, val) => {
    setArr(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setError('');
    setGames([]);
    setLoading(true);

    try {
      const res = await axios.post('/api/recommendations', {
        userPrompt: prompt,
        preferences: { genres, platforms, mood, playTime },
        apiKey,
      });
      setGames(res.data.games);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Check your API key and server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-hero">
        <h1 className="form-title">What do you want to play?</h1>
        <p className="form-subtitle">Describe your vibe — the AI will find your next obsession</p>
      </div>

      <div className="prompt-wrap">
        <textarea
          className="prompt-input"
          placeholder="e.g. I love open-world games with great stories, recently played Elden Ring and The Witcher 3..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          rows={3}
          required
        />
      </div>

      <div className="filters">
        <FilterGroup label="Genre">
          {GENRES.map(g => (
            <Chip key={g} label={g} active={genres.includes(g)} onClick={() => toggle(genres, setGenres, g)} />
          ))}
        </FilterGroup>

        <FilterGroup label="Platform">
          {PLATFORMS.map(p => (
            <Chip key={p} label={p} active={platforms.includes(p)} onClick={() => toggle(platforms, setPlatforms, p)} />
          ))}
        </FilterGroup>

        <div className="filter-row">
          <FilterGroup label="Mood">
            {MOODS.map(m => (
              <Chip key={m} label={m} active={mood === m} onClick={() => setMood(mood === m ? '' : m)} />
            ))}
          </FilterGroup>

          <FilterGroup label="Play Time">
            {PLAYTIMES.map(t => (
              <Chip key={t} label={t} active={playTime === t} onClick={() => setPlayTime(playTime === t ? '' : t)} />
            ))}
          </FilterGroup>
        </div>
      </div>

      <button className="submit-btn" type="submit" disabled={loading || !prompt.trim()}>
        {loading ? 'Finding games...' : '⚡ Get Recommendations'}
      </button>
    </form>
  );
}

function FilterGroup({ label, children }) {
  return (
    <div className="filter-group">
      <span className="filter-label">{label}</span>
      <div className="chips">{children}</div>
    </div>
  );
}

function Chip({ label, active, onClick }) {
  return (
    <button type="button" className={`chip ${active ? 'active' : ''}`} onClick={onClick}>
      {label}
    </button>
  );
}
