'use client';
import React, { useEffect, useRef } from 'react';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import { useVFS } from '@/system/filesystem/vfs';
import { processManager } from '@/system/kernel/processManager';

export default function TerminalApp() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);
  const { ls, mkdir, touch, readFile, rm } = useVFS();
  const currentPath = useRef('/home/user');

  useEffect(() => {
    if (!terminalRef.current) return;
    const term = new Terminal({ cursorBlink: true, fontSize: 14, fontFamily: 'Menlo, Monaco, "Courier New", monospace', theme: { background: 'rgba(0, 0, 0, 0)', foreground: '#ffffff' }, allowTransparency: true });
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    fitAddon.fit();
    xtermRef.current = term;
    term.writeln('Welcome to Browser OS Terminal');
    term.write(`\r\n\x1b[32muser@browser-os\x1b[0m:\x1b[34m${currentPath.current}\x1b[0m$ `);
    let input = '';
    term.onData((data) => {
      const code = data.charCodeAt(0);
      if (code === 13) {
        term.write('\r\n');
        handleCommand(input);
        input = '';
        term.write(`\x1b[32muser@browser-os\x1b[0m:\x1b[34m${currentPath.current}\x1b[0m$ `);
      } else if (code === 127) {
        if (input.length > 0) { input = input.slice(0, -1); term.write('\b \b'); }
      } else { input += data; term.write(data); }
    });
    return () => term.dispose();
  }, []);

  const handleCommand = (cmd: string) => {
    const [name, ...args] = cmd.trim().split(/\s+/);
    const term = xtermRef.current;
    if (!term) return;
    switch (name) {
      case 'help': term.writeln('Commands: ls, cd, mkdir, touch, cat, rm, ps, clear, help'); break;
      case 'ls': term.writeln(ls(args[0] || '.').join('  ')); break;
      case 'mkdir': if (!args[0]) term.writeln('usage: mkdir <dirname>'); else mkdir(args[0]); break;
      case 'touch': if (!args[0]) term.writeln('usage: touch <filename>'); else touch(args[0]); break;
      case 'cat':
        if (!args[0]) term.writeln('usage: cat <filename>');
        else { const content = readFile(args[0]); if (content !== undefined) term.writeln(content); else term.writeln(`cat: ${args[0]}: No such file`); }
        break;
      case 'rm': if (!args[0]) term.writeln('usage: rm <filename>'); else rm(args[0]); break;
      case 'ps': term.writeln(processManager.listProcesses()); break;
      case 'clear': term.clear(); break;
      case 'cd':
        if (!args[0]) currentPath.current = '/home/user';
        else {
          if (args[0] === '..') {
            const parts = currentPath.current.split('/').filter(Boolean);
            parts.pop();
            currentPath.current = '/' + parts.join('/');
          } else {
            const files = ls('.');
            if (files.includes(args[0])) currentPath.current = currentPath.current === '/' ? `/${args[0]}` : `${currentPath.current}/${args[0]}`;
            else term.writeln(`cd: ${args[0]}: No such directory`);
          }
        }
        break;
      case '': break;
      default: term.writeln(`command not found: ${name}`);
    }
  };

  return <div ref={terminalRef} style={{ width: '100%', height: '100%', padding: '10px' }} />;
}
