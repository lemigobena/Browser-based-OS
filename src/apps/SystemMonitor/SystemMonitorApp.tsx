'use client';

import React, { useEffect, useState } from 'react';
import { useOSStore } from '@/system/stores/useOSStore';
import { processManager } from '@/system/kernel/processManager';
import { Activity, Cpu, Database, XCircle } from 'lucide-react';

export default function SystemMonitorApp() {
  const { processes, closeApp } = useOSStore();
  const [cpuUsage, setCpuUsage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(Math.random() * 15) + 5); // Simulated background CPU
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sysmon-container">
      <div className="sysmon-stats">
        <div className="stat-card">
          <Cpu size={24} />
          <div className="stat-info">
            <span className="stat-label">CPU Usage</span>
            <span className="stat-value">{cpuUsage + (processes.length * 2)}%</span>
          </div>
        </div>
        <div className="stat-card">
          <Database size={24} />
          <div className="stat-info">
            <span className="stat-label">Memory</span>
            <span className="stat-value">{(256 + processes.length * 42)} MB</span>
          </div>
        </div>
      </div>

      <div className="process-list">
        <div className="process-header">
          <span>Process Name</span>
          <span>PID</span>
          <span>Actions</span>
        </div>
        {processes.map(p => (
          <div key={p.pid} className="process-item">
            <div className="process-info">
              <Activity size={14} className="process-icon" />
              <span>{p.title}</span>
            </div>
            <span className="process-pid">{p.pid}</span>
            <button className="kill-btn" onClick={() => closeApp(p.pid)}>
              <XCircle size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
