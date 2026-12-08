import { app, BrowserWindow, ipcMain, screen } from 'electron';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { mapMedicines, MEDICINES_QUERY } from './data/medicine-query.js';

if (started) {
    app.quit();
}

let database;

function getDatabase() {
    if (!database) {
        const databasePath = app.isPackaged
            ? path.join(process.resourcesPath, 'database.db')
            : path.join(app.getAppPath(), 'src', 'data', 'database.db');

        database = new DatabaseSync(databasePath, { readOnly: true });
    }

    return database;
}

ipcMain.handle('medicines:list', () => {
    return mapMedicines(getDatabase().prepare(MEDICINES_QUERY).all());
});

app.on('before-quit', () => {
    database?.close();
});

function calculateNineSixteenSize() {
    
    const primaryDisplay = screen.getPrimaryDisplay();

    if (primaryDisplay.bounds.width < primaryDisplay.bounds.height) {
        const width = primaryDisplay.bounds.height * 0.5;
        const height = primaryDisplay.bounds.width * 0.5;
    } else {
        const width = primaryDisplay.bounds.width;
        const height = primaryDisplay.bounds.height;
    }

    return {
        width,
        height
    };
}

const createWindow = () => {
    const size = calculateNineSixteenSize();

    const mainWindow = new BrowserWindow({
        width: size.width,
        height: size.height,
        
        minWidth: size.width * 0.85,
        minHeight: size.height * 0.85,
        
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
        },
        
        center: true,  
        resizable: false,             
    });

    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    } else {
        mainWindow.loadFile(
            path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
        );
    }

    mainWindow.webContents.openDevTools();
};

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
