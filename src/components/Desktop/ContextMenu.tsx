'use client';

import React, { useEffect, useState } from 'react';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  items: { label: string; action: () => void; icon?: any }[];
}

export default function ContextMenu({ x, y, onClose, items }: ContextMenuProps) {
  useEffect(() => {
    const handleClick = () => onClose();
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [onClose]);

  return (
    <div 
      className="context-menu"
      style={{ top: y, left: x }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, i) => (
        <button key={i} className="menu-item" onClick={() => { item.action(); onClose(); }}>
          {item.icon && <span className="menu-icon">{item.icon}</span>}
          <span className="menu-label">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
