'use client';
import React, { useState } from 'react';
export default function NotepadApp() {
  const [content, setContent] = useState('');
  return (
    <div className="notepad-container">
      <textarea className="notepad-textarea" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Start typing..." spellCheck={false} />
    </div>
  );
}
