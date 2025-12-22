import { create } from 'zustand';

export type AppId = 'terminal' | 'file-explorer' | 'notepad' | 'calculator' | 'settings' | 'browser' | 'sys-monitor' | 'image-viewer';

export interface Process {
  pid: number;
  id: AppId;
  title: string;
  minimized: boolean;
  maximized: boolean;
  focused: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number | string;
  height: number | string;
}

interface OSState {
  processes: Process[];
  nextPid: number;
  activePid: number | null;
  wallpaper: string;
  
  // Actions
  launchApp: (id: AppId, title: string) => void;
  closeApp: (pid: number) => void;
  focusApp: (pid: number) => void;
  minimizeApp: (pid: number) => void;
  maximizeApp: (pid: number) => void;
  updateWindow: (pid: number, updates: Partial<Process>) => void;
  setWallpaper: (url: string) => void;
}

export const useOSStore = create<OSState>((set, get) => ({
  processes: [],
  nextPid: 1,
  activePid: null,
  wallpaper: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?auto=format&fit=crop&q=80&w=2070',

  launchApp: (id, title) => {
    const { nextPid, processes } = get();
    const pid = nextPid;
    
    // Default window positions
    const newProcess: Process = {
      pid,
      id,
      title,
      minimized: false,
      maximized: false,
      focused: true,
      zIndex: processes.length + 10,
      x: 100 + (processes.length * 30),
      y: 100 + (processes.length * 30),
      width: 800,
      height: 500,
    };

    set((state) => ({
      processes: [...state.processes.map(p => ({ ...p, focused: false })), newProcess],
      nextPid: state.nextPid + 1,
      activePid: pid,
    }));
  },

  closeApp: (pid) => {
    set((state) => ({
      processes: state.processes.filter(p => p.pid !== pid),
      activePid: state.activePid === pid ? null : state.activePid,
    }));
  },

  focusApp: (pid) => {
    set((state) => {
      const maxZ = Math.max(0, ...state.processes.map(p => p.zIndex));
      return {
        processes: state.processes.map(p => ({
          ...p,
          focused: p.pid === pid,
          zIndex: p.pid === pid ? maxZ + 1 : p.zIndex,
          minimized: p.pid === pid ? false : p.minimized,
        })),
        activePid: pid,
      };
    });
  },

  minimizeApp: (pid) => {
    set((state) => ({
      processes: state.processes.map(p => 
        p.pid === pid ? { ...p, minimized: true, focused: false } : p
      ),
      activePid: state.activePid === pid ? null : state.activePid,
    }));
  },

  maximizeApp: (pid) => {
    set((state) => ({
      processes: state.processes.map(p => 
        p.pid === pid ? { ...p, maximized: !p.maximized } : p
      ),
    }));
  },

  updateWindow: (pid, updates) => {
    set((state) => ({
      processes: state.processes.map(p => 
        p.pid === pid ? { ...p, ...updates } : p
      ),
    }));
  },

  setWallpaper: (url) => set({ wallpaper: url }),
}));
