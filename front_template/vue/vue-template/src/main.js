import { app, BrowserWindow, ipcMain, screen } from 'electron';
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import started from 'electron-squirrel-startup';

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
    const statement = getDatabase().prepare(`
        SELECT
            product.id,
            trade_name.name AS tradeName,
            active_substance.name_ru AS activeSubstance,
            active_substance.name_latin AS internationalName,
            COALESCE(primary_group.name, linked_groups.names) AS medicineGroup,
            dosage_form.name AS dosageForm,
            treatment_course.content AS treatmentCourse,
            dosing_regimen.regimen_text AS dosingRegimen
        FROM drug_product AS product
        JOIN trade_name ON trade_name.id = product.trade_name_id
        JOIN active_substance ON active_substance.id = trade_name.substance_id
        JOIN dosage_form ON dosage_form.id = product.dosage_form_id
        LEFT JOIN pharmacotherapeutic_group AS primary_group
            ON primary_group.id = product.group_id
        LEFT JOIN treatment_course
            ON treatment_course.id = dosage_form.course_id
        LEFT JOIN dosing_regimen
            ON dosing_regimen.id = dosage_form.dosing_regimen_id
        LEFT JOIN (
            SELECT
                product_group.drug_product_id,
                group_concat(pharmacotherapeutic_group.name, ', ') AS names
            FROM product_group
            JOIN pharmacotherapeutic_group
                ON pharmacotherapeutic_group.id = product_group.group_id
            GROUP BY product_group.drug_product_id
        ) AS linked_groups ON linked_groups.drug_product_id = product.id
        ORDER BY trade_name.name COLLATE NOCASE
    `);

    return statement.all().map((medicine) => ({
        id: medicine.id,
        tradeName: medicine.tradeName,
        activeSubstance: medicine.activeSubstance,
        internationalName: medicine.internationalName,
        group: medicine.medicineGroup ?? '',
        dosageForm: medicine.dosageForm,
        treatmentCourse: medicine.treatmentCourse ?? '',
        dosingRegimen: medicine.dosingRegimen ?? '',
    }));
});

app.on('before-quit', () => {
    database?.close();
});

function calculateNineSixteenSize() {
    const primaryDisplay = screen.getPrimaryDisplay();
    const width = primaryDisplay.bounds.height * 0.5;
    const height = primaryDisplay.bounds.width * 0.5;
    
    return {
        width,
        height
    };
}

const createWindow = () => {
    const size = calculateNineSixteenSize();
    
    console.log(`Creating window with 9:16 ratio - Width: ${size.width}px, Height: ${size.height}px`); // ← для отладки
    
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
