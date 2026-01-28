const { app, BrowserWindow, screen } = require("electron")
const path = require("path")

let mainWindow

function createWindow() {
  const { width: ScreenW, height: ScreenH } = screen.getPrimaryDisplay().bounds

  mainWindow = new BrowserWindow({
    width: ScreenW / 5,               // largeur = écran
    height: 75,              // hauteur = écran
    x: ScreenW / 2 - (ScreenW / 5 / 2),
    y: 10,                // position Y
    frame:false,
    resizable:false,
    webPreferences: {
      preload: path.join(__dirname, "../preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  // Dev : React dev server
  mainWindow.loadURL("http://localhost:3000")

  // Prod : build React
  // mainWindow.loadFile(path.join(__dirname, "../react/build/index.html"))
}

app.whenReady().then(createWindow)

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit()
})
