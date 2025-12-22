'use client';
import React, { ReactNode } from 'react';
import { Rnd } from 'react-rnd';
import { X, Minus, Square } from 'lucide-react';
import { useOSStore, Process } from '@/system/stores/useOSStore';

interface WindowProps { process: Process; children: ReactNode; }

export default function Window({ process, children }: WindowProps) {
  const { focusApp, closeApp, minimizeApp, maximizeApp, updateWindow } = useOSStore();
  if (process.minimized) return null;
  return (
    <Rnd
      size={process.maximized ? { width: '100%', height: 'calc(100vh - 48px)' } : { width: process.width, height: process.height }}
      position={process.maximized ? { x: 0, y: 0 } : { x: process.x, y: process.y }}
      onDragStop={(e, d) => !process.maximized && updateWindow(process.pid, { x: d.x, y: d.y })}
      onResizeStop={(e, dir, ref, delta, pos) => !process.maximized && updateWindow(process.pid, { width: ref.style.width, height: ref.style.height, ...pos })}
      dragHandleClassName="window-title-bar" bounds="parent" style={{ zIndex: process.zIndex }}
      onClick={() => focusApp(process.pid)} disableDragging={process.maximized} enableResizing={!process.maximized}
    >
      <div className={`window-container ${process.focused ? 'focused' : ''} ${process.maximized ? 'maximized' : ''}`}>
        <div className="window-title-bar">
          <span className="title-text">{process.title}</span>
          <div className="title-controls">
            <button className="control-btn" onClick={(e) => { e.stopPropagation(); minimizeApp(process.pid); }}><Minus size={14} /></button>
            <button className="control-btn" onClick={(e) => { e.stopPropagation(); maximizeApp(process.pid); }}><Square size={12} /></button>
            <button className="control-btn close" onClick={(e) => { e.stopPropagation(); closeApp(process.pid); }}><X size={14} /></button>
          </div>
        </div>
        <div className="window-content">{children}</div>
      </div>
    </Rnd>
  );
}
