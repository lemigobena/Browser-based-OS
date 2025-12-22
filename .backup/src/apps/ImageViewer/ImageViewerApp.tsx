'use client';

import React, { useState } from 'react';
import { ImageIcon, ZoomIn, ZoomOut, Maximize } from 'lucide-react';

export default function ImageViewerApp() {
  const [zoom, setZoom] = useState(1);
  const [image, setImage] = useState('https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&q=80&w=1000');

  return (
    <div className="image-viewer-container">
      <div className="viewer-toolbar">
        <button onClick={() => setZoom(prev => Math.min(prev + 0.2, 3))}><ZoomIn size={18} /></button>
        <button onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.5))}><ZoomOut size={18} /></button>
        <button onClick={() => setZoom(1)}><Maximize size={18} /></button>
      </div>
      <div className="image-display">
        <img 
          src={image} 
          alt="Viewer" 
          style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease' }} 
        />
      </div>
    </div>
  );
}
