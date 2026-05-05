import React, { useState } from 'react';
import { useApiKey } from '../context/ApiKeyContext';
import './ApiKeyModal.css';

export default function ApiKeyModal({ onClose }) {
  const { apiKey, saveKey } = useApiKey();
  const [input, setInput] = useState(apiKey);
  const [show, setShow] = useState(false);

  const handleSave = () => {
    saveKey(input.trim());
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>🔑 Anthropic API Key</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <p className="modal-desc">
          Your key is stored in your browser's localStorage and sent directly to the server for AI calls.
          Get your key at <a href="https://console.anthropic.com" target="_blank" rel="noreferrer">console.anthropic.com</a>.
        </p>

        <div className="key-input-wrap">
          <input
            type={show ? 'text' : 'password'}
            className="key-input"
            placeholder="sk-ant-..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            autoFocus
          />
          <button className="toggle-show" onClick={() => setShow(!show)}>
            {show ? '🙈' : '👁'}
          </button>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-save" onClick={handleSave}>Save Key</button>
        </div>
      </div>
    </div>
  );
}
