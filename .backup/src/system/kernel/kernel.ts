import { useOSStore, AppId } from '../stores/useOSStore';
import { useVFS } from '../filesystem/vfs';

class Kernel {
  private static instance: Kernel;
  private constructor() {}
  public static getInstance(): Kernel {
    if (!Kernel.instance) Kernel.instance = new Kernel();
    return Kernel.instance;
  }
  public syscall = {
    execute: (command: string) => console.log(`Executing: ${command}`),
    spawn: (appId: AppId, title: string) => useOSStore.getState().launchApp(appId, title),
    kill: (pid: number) => useOSStore.getState().closeApp(pid),
    fs: {
      read: (path: string) => useVFS.getState().readFile(path),
      write: (path: string, content: string) => useVFS.getState().touch(path, content),
      delete: (path: string) => useVFS.getState().rm(path),
    }
  };
  public boot() {
    console.log('Booting Antigravity OS...');
  }
}
export const kernel = Kernel.getInstance();
