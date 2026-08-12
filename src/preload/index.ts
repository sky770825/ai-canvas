import { contextBridge, ipcRenderer } from 'electron';

// Electron → Renderer 的 IPC 通道(取代 Tauri Command)
// Day 0 只放最小可擴展點,後續 native feature 從這裡加
const api = {
  // 系統
  platform: process.platform,
  // 檔案(後續)
  openFile: (path: string) => ipcRenderer.invoke('fs:open', path),
  saveFile: (path: string, data: string) => ipcRenderer.invoke('fs:save', { path, data }),
};

contextBridge.exposeInMainWorld('electronAPI', api);

export type ElectronAPI = typeof api;
