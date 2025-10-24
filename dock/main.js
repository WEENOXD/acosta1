const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let mainWindow = null;
let chatWindows = [];

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    backgroundColor: '#000000',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    frame: true,
    titleBarStyle: 'default',
    icon: path.join(__dirname, 'icon.png')
  });

  mainWindow.loadFile('index.html');

  // Open DevTools in development
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createChatWindow(modelName, modelStage) {
  const chatWindow = new BrowserWindow({
    width: 900,
    height: 700,
    backgroundColor: '#000000',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    frame: true,
    titleBarStyle: 'default',
    parent: mainWindow,
    modal: false,
  });

  chatWindow.loadFile('chat.html', {
    query: {
      model: modelName,
      stage: modelStage
    }
  });

  // Open DevTools for debugging
  //chatWindow.webContents.openDevTools();

  chatWindow.on('closed', () => {
    const index = chatWindows.indexOf(chatWindow);
    if (index > -1) {
      chatWindows.splice(index, 1);
    }
  });

  chatWindows.push(chatWindow);
  return chatWindow;
}

// Handle IPC messages
ipcMain.on('open-chat', (event, modelName, modelStage) => {
  createChatWindow(modelName, modelStage);
});

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
