import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FileNode {
  name: string;
  type: 'file' | 'dir';
  content?: string;
  children?: Record<string, FileNode>;
  updatedAt: number;
}

interface VFSState {
  root: FileNode;
  currentPath: string;
  mkdir: (path: string) => void;
  touch: (path: string, content?: string) => void;
  rm: (path: string) => void;
  readFile: (path: string) => string | undefined;
  ls: (path: string) => string[];
  syncCloud: () => Promise<void>;
}

const initialRoot: FileNode = {
  name: '/', type: 'dir', updatedAt: Date.now(),
  children: {
    home: { name: 'home', type: 'dir', updatedAt: Date.now(), children: { user: { name: 'user', type: 'dir', updatedAt: Date.now(), children: { documents: { name: 'documents', type: 'dir', updatedAt: Date.now(), children: {} }, desktop: { name: 'desktop', type: 'dir', updatedAt: Date.now(), children: {} } } } } },
    system: { name: 'system', type: 'dir', updatedAt: Date.now(), children: {} },
    tmp: { name: 'tmp', type: 'dir', updatedAt: Date.now(), children: {} },
  }
};

export const useVFS = create<VFSState>()(persist((set, get) => ({
  root: initialRoot,
  currentPath: '/home/user',
  mkdir: (path) => {
    set((state) => {
      const newRoot = { ...state.root };
      const parts = path.startsWith('/') ? path.split('/').filter(Boolean) : [...state.currentPath.split('/').filter(Boolean), ...path.split('/').filter(Boolean)];
      let current = newRoot;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!current.children) current.children = {};
        if (i === parts.length - 1) {
          current.children[part] = { name: part, type: 'dir', updatedAt: Date.now(), children: {} };
        } else {
          if (!current.children[part]) current.children[part] = { name: part, type: 'dir', updatedAt: Date.now(), children: {} };
          current = current.children[part];
        }
      }
      return { root: newRoot };
    });
  },
  touch: (path, content = '') => {
    set((state) => {
      const newRoot = { ...state.root };
      const parts = path.startsWith('/') ? path.split('/').filter(Boolean) : [...state.currentPath.split('/').filter(Boolean), ...path.split('/').filter(Boolean)];
      let current = newRoot;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!current.children) current.children = {};
        if (i === parts.length - 1) {
          current.children[part] = { name: part, type: 'file', content, updatedAt: Date.now() };
        } else {
          if (!current.children[part]) current.children[part] = { name: part, type: 'dir', updatedAt: Date.now(), children: {} };
          current = current.children[part];
        }
      }
      return { root: newRoot };
    });
  },
  rm: (path) => {
    set((state) => {
      const newRoot = { ...state.root };
      const parts = path.startsWith('/') ? path.split('/').filter(Boolean) : [...state.currentPath.split('/').filter(Boolean), ...path.split('/').filter(Boolean)];
      let current = newRoot;
      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (!current.children || !current.children[part]) return state;
        current = current.children[part];
      }
      const lastPart = parts[parts.length - 1];
      if (current.children) delete current.children[lastPart];
      return { root: newRoot };
    });
  },
  readFile: (path) => {
    const state = get();
    const parts = path.startsWith('/') ? path.split('/').filter(Boolean) : [...state.currentPath.split('/').filter(Boolean), ...path.split('/').filter(Boolean)];
    let current = state.root;
    for (const part of parts) {
      if (!current.children || !current.children[part]) return undefined;
      current = current.children[part];
    }
    return current.content;
  },
  ls: (path) => {
    const state = get();
    const parts = path === '.' ? state.currentPath.split('/').filter(Boolean) : (path.startsWith('/') ? path.split('/').filter(Boolean) : [...state.currentPath.split('/').filter(Boolean), ...path.split('/').filter(Boolean)]);
    let current = state.root;
    for (const part of parts) {
      if (!current.children || !current.children[part]) return [];
      current = current.children[part];
    }
    return Object.keys(current.children || {});
  },
  syncCloud: async () => {
    const state = get();
    try {
      await fetch('/api/vfs/sync', { method: 'POST', body: JSON.stringify({ root: state.root }), headers: { 'Content-Type': 'application/json' }});
    } catch (error) { console.error(error); }
  },
}), { name: 'vfs-storage' }));
