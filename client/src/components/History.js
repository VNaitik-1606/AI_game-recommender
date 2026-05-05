import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './History.css';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = async (id, e) => {
    e.stopPropagation();
    try {
      await axios.delete(`/api/history/${id}`);
      setHistory(h => h.filter(x => x._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  if (loading) return (
    <div className="history-loading">
      <div className="loading-spinner" />
      <p>Loading history...</p>
    </div>
  );

  if (history.length === 0) return (
    <div className="history-empty">
      <div className="empty-icon">📋</div>
      <h2>No search history yet</h2>
      <p>Your past recommendations will appear here</p>
    </div>
  );

  return (
    <div className="history">
      <div className="history-header">
        <h2 className="history-title">Search History</h2>
        <span className="history-count">{history.length} searches</span>
      </div>

      <div className="history-list">
        {history.map((entry) => (
          <div
            key={entry._id}
            className={`history-entry ${expanded === entry._id ? 'open' : ''}`}
          >
            <div className="entry-header" onClick={() => setExpanded(expanded === entry._id ? null : entry._id)}>
              <div className="entry-info">
                <p className="entry-prompt">"{entry.userPrompt}"</p>
                <span className="entry-meta">
                  {entry.games?.length} games · {new Date(entry.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <div className="entry-actions">
                <button className="delete-btn" onClick={(e) => deleteEntry(entry._id, e)} title="Delete">✕</button>
                <span className="chevron">{expanded === entry._id ? '▲' : '▼'}</span>
              </div>
            </div>

            {expanded === entry._id && (
              <div className="entry-games">
                {entry.games?.map((g, i) => (
                  <div key={i} className="mini-game">
                    <span className="mini-rank">#{i + 1}</span>
                    <div className="mini-info">
                      <span className="mini-title">{g.title}</span>
                      <span className="mini-meta">{g.genre} · {g.platform}</span>
                    </div>
                    <span className="mini-rating">{g.rating}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
