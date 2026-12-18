const { app, BrowserWindow } = require('electron');
process.env.HOST = '127.0.0.1';
process.env.PORT = '0';
const server = require('../server/index.cjs');
function createWindow() {
  const win = new BrowserWindow({ width: 1280, height: 820, minWidth: 360, minHeight: 600, backgroundColor: '#18181a', webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true } });
  const open = () => win.loadURL(`http://127.0.0.1:${server.address().port}`);
  if (server.listening) open(); else server.once('listening', open);
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });


