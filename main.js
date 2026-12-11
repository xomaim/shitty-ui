const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 832,
    height: 655,
    useContentSize: true,
    resizable: false,
    maximizable: false,
    autoHideMenuBar: true,
    backgroundColor: '#030304',
    title: 'Settings UI',
  });

  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'index.html'));

  // Make the in-page Close button actually close the window.
  win.webContents.on('did-finish-load', () => {
    win.webContents.executeJavaScript(`
      document.querySelector('button[aria-label="Close"]')
        ?.addEventListener('click', () => window.close());
    `);
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
