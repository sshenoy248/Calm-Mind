import { app, BrowserWindow, ipcMain } from "electron";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let win: BrowserWindow | null = null;

async function createWindow() {
  win = new BrowserWindow({
    width: 1080,
    height: 720,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: "#f8fafc", // slate-50
    frame: false,                // <— we draw our own header
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "hidden",
    trafficLightPosition: { x: 12, y: 12 }, // macOS only; adjust if you like
    webPreferences: {
      preload: join(__dirname, "preload.js"), // path must point to built file
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const isDev = !!process.env.VITE_DEV;
  if (isDev) await win.loadURL("http://localhost:5173");
  else await win.loadFile(join(__dirname, "../dist/index.html"));
}

/* Window control IPC */
ipcMain.handle("win:minimize", () => win?.minimize());
ipcMain.handle("win:maximize", () => (win?.isMaximized() ? win?.restore() : win?.maximize()));
ipcMain.handle("win:close", () => win?.close());
ipcMain.handle("win:isMaximized", () => win?.isMaximized() ?? false);


app.whenReady().then(createWindow);
app.on("window-all-closed", () => process.platform !== "darwin" && app.quit());
app.on("activate", () => (BrowserWindow.getAllWindows().length === 0) && createWindow());