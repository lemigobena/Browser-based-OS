'use client';
import React, { useState } from 'react';
import { useVFS } from '@/system/filesystem/vfs';
import { Folder, HardDrive } from 'lucide-react';

export default function FileExplorerApp() {
  const { ls } = useVFS();
  const [currentPath, setCurrentPath] = useState('/');
  const files = ls(currentPath);

  return (
    <div className="explorer-container">
      <div className="explorer-sidebar">
        <div className="sidebar-item active"><HardDrive size={16} /> <span>System (C:)</span></div>
        <div className="sidebar-sub">
          <div className="sidebar-item" onClick={() => setCurrentPath('/home/user/documents')}><Folder size={16} /> <span>Documents</span></div>
          <div className="sidebar-item" onClick={() => setCurrentPath('/home/user/desktop')}><Folder size={16} /> <span>Desktop</span></div>
        </div>
      </div>
      <div className="explorer-main">
        <div className="explorer-toolbar"><div className="address-bar">{currentPath}</div></div>
        <div className="explorer-grid">
          {files.map(file => (
            <div key={file} className="explorer-item" onDoubleClick={() => setCurrentPath(prev => prev === '/' ? `/${file}` : `${prev}/${file}`)}>
              <div className="item-icon"><Folder size={48} className="folder-icon" /></div>
              <span className="item-label">{file}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
