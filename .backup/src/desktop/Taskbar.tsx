'use client';
import React, { useState } from 'react';
import { useOSStore, AppId } from '@/system/stores/useOSStore';
import { Terminal, Folder, FileText, Calculator, LayoutGrid, Globe, Activity, Image } from 'lucide-react';

export default function Taskbar() {
  const { processes, launchApp, focusApp } = useOSStore();
  const [showLauncher, setShowLauncher] = useState(false);
  const apps: { id: AppId; icon: any; label: string }[] = [
    { id: 'terminal', icon: <Terminal size={20} />, label: 'Terminal' },
    { id: 'file-explorer', icon: <Folder size={20} />, label: 'Files' },
    { id: 'notepad', icon: <FileText size={20} />, label: 'Notes' },
    { id: 'calculator', icon: <Calculator size={20} />, label: 'Calc' },
    { id: 'browser', icon: <Globe size={20} />, label: 'Browser' },
    { id: 'sys-monitor', icon: <Activity size={20} />, label: 'Monitor' },
    { id: 'image-viewer', icon: <Image size={20} />, label: 'Images' },
  ];
  return (
    <div className="taskbar-container">
      <button className="start-button" onClick={() => setShowLauncher(!showLauncher)}><LayoutGrid size={24} /></button>
      <div className="taskbar-apps">
        {apps.map((app) => (
          <button key={app.id} className="taskbar-app-icon" onClick={() => launchApp(app.id, app.label)}>{app.icon}</button>
        ))}
        <div className="taskbar-divider" />
        {processes.map((process) => (
          <button key={process.pid} className={`taskbar-process ${process.focused ? 'active' : ''}`} onClick={() => focusApp(process.pid)}>
            <span className="process-title">{process.title}</span>
          </button>
        ))}
      </div>
      <div className="taskbar-tray">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
      {showLauncher && (
        <div className="app-launcher">
          <div className="launcher-header">Applications</div>
          <div className="launcher-grid">
            {apps.map((app) => (
              <button key={app.id} className="launcher-item" onClick={() => { launchApp(app.id, app.label); setShowLauncher(false); }}>
                <div className="launcher-icon">{app.icon}</div>
                <span className="launcher-label">{app.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
