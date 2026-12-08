const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Paste your hosted website link here so Google/Facebook/GitHub login works in the desktop app.
const APP_URL = '';

function createWindow() {
  const win = new BrowserWindow({
    width: 480,
    height: 820,
    minWidth: 360,
    minHeight: 600,
    title: 'Crew Payroll',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  Menu.setApplicationMenu(null);
  const local = () => win.loadFile(path.join(__dirname, 'index.html'));
  if (APP_URL) { win.loadURL(APP_URL); win.webContents.on('did-fail-load', local); } else local();
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
