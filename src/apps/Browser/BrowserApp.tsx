'use client';
import React, { useState } from 'react';
import { Search, RotateCcw, ChevronLeft, ChevronRight, Home } from 'lucide-react';

export default function BrowserApp() {
  const [url, setUrl] = useState('https://www.google.com/search?igu=1');
  const [inputUrl, setInputUrl] = useState('https://google.com');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    let targetUrl = inputUrl;
    if (!targetUrl.startsWith('http')) {
      targetUrl = `https://www.google.com/search?q=${encodeURIComponent(targetUrl)}&igu=1`;
    }
    setUrl(targetUrl);
  };

  return (
    <div className="browser-container">
      <div className="browser-toolbar">
        <div className="browser-controls">
          <button className="browser-btn"><ChevronLeft size={16} /></button>
          <button className="browser-btn"><ChevronRight size={16} /></button>
          <button className="browser-btn" onClick={() => setUrl('https://www.google.com/search?igu=1')}><RotateCcw size={16} /></button>
          <button className="browser-btn"><Home size={16} /></button>
        </div>
        <form className="browser-address-bar" onSubmit={handleSearch}>
          <Search size={14} className="search-icon" />
          <input type="text" value={inputUrl} onChange={(e) => setInputUrl(e.target.value)} className="address-input" />
        </form>
      </div>
      <div className="browser-iframe-container">
        <iframe src={url} className="browser-iframe" title="Browser View" sandbox="allow-scripts allow-same-origin allow-forms" />
      </div>
    </div>
  );
}
