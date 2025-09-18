import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("native", {
  saveBlobAsZip: (blob: Blob, suggestedName: string) =>
    // eslint-disable-next-line no-async-promise-executor
    new Promise<void>(async (resolve, reject) => {
      try {
        const arrayBuffer = await blob.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        await ipcRenderer.invoke("native:saveZip", { buffer, suggestedName });
        resolve();
      } catch (e) {
        reject(e);
      }
    }),
});

contextBridge.exposeInMainWorld("win", {
  minimize: () => ipcRenderer.invoke("win:minimize"),
  maximize: () => ipcRenderer.invoke("win:maximize"),
  close:    () => ipcRenderer.invoke("win:close"),
  isMaximized: () => ipcRenderer.invoke("win:isMaximized"),
});
