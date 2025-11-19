'use client';
import React from 'react';
import Taskbar from './Taskbar';
import Window from '@/components/Window';
import { useOSStore } from '@/system/stores/useOSStore';

// Temporary lazy loads or imports
import TerminalApp from '@/apps/Terminal/TerminalApp';
import FileExplorerApp from '@/apps/FileExplorer/FileExplorerApp';
import NotepadApp from '@/apps/Notes/NotepadApp';
import CalculatorApp from '@/apps/Calculator/CalculatorApp';
import BrowserApp from '@/apps/Browser/BrowserApp';
import SystemMonitorApp from '@/apps/SystemMonitor/SystemMonitorApp';
import ImageViewerApp from '@/apps/ImageViewer/ImageViewerApp';

export default function Desktop() {
  const { processes, wallpaper } = useOSStore();
  const renderApp = (process: any) => {
    switch (process.id) {
      case 'terminal': return <TerminalApp />;
      case 'file-explorer': return <FileExplorerApp />;
      case 'notepad': return <NotepadApp />;
      case 'calculator': return <CalculatorApp />;
      case 'browser': return <BrowserApp />;
      case 'sys-monitor': return <SystemMonitorApp />;
      case 'image-viewer': return <ImageViewerApp />;
      default: return <div>Unknown App</div>;
    }
  };
  return (
    <div className="desktop-container" style={{ backgroundImage: `url(${wallpaper})` }}>
      <div className="windows-layer">
        {processes.map((process) => (
          <Window key={process.pid} process={process}>{renderApp(process)}</Window>
        ))}
      </div>
      <Taskbar />
    </div>
  );
}
