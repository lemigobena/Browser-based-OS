import { useOSStore, Process } from '../stores/useOSStore';

export class ProcessManager {
  private static instance: ProcessManager;
  private constructor() {}
  public static getInstance(): ProcessManager {
    if (!ProcessManager.instance) ProcessManager.instance = new ProcessManager();
    return ProcessManager.instance;
  }
  public getSystemProcesses(): Partial<Process>[] {
    return [
      { pid: 0, title: 'Kernel', id: 'terminal' as any },
      { pid: 1, title: 'Window Manager', id: 'settings' as any },
      { pid: 2, title: 'VFS Daemon', id: 'file-explorer' as any },
    ];
  }
  public listProcesses(): string {
    const userProcesses = useOSStore.getState().processes;
    const systemProcesses = this.getSystemProcesses();
    let output = 'PID\tNAME\t\tSTATUS\r\n';
    systemProcesses.forEach(p => output += `${p.pid}\t${p.title}\t[RUNNING]\r\n`);
    userProcesses.forEach(p => output += `${p.pid}\t${p.title}\t\t[ACTIVE]\r\n`);
    return output;
  }
}
export const processManager = ProcessManager.getInstance();
