import React, { createContext, useContext, useState } from 'react';

const ApiKeyContext = createContext();

export function ApiKeyProvider({ children }) {
  const [apiKey, setApiKey] = useState(localStorage.getItem('anthropic_key') || '');

  const saveKey = (key) => {
    setApiKey(key);
    localStorage.setItem('anthropic_key', key);
  };

  return (
    <ApiKeyContext.Provider value={{ apiKey, saveKey }}>
      {children}
    </ApiKeyContext.Provider>
  );
}

export const useApiKey = () => useContext(ApiKeyContext);
