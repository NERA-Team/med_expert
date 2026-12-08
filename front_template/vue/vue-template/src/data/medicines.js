import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection,
} from '@capacitor-community/sqlite';
import { mapMedicines, MEDICINES_QUERY } from './medicine-query.js';

const DATABASE_NAME = 'medexpert';
const sqliteConnection = new SQLiteConnection(CapacitorSQLite);
let androidDatabasePromise;

async function getAndroidDatabase() {
  if (!androidDatabasePromise) {
    androidDatabasePromise = (async () => {
      await sqliteConnection.copyFromAssets(false);

      const { result: isConnected } = await sqliteConnection.isConnection(
        DATABASE_NAME,
        true,
      );
      const database = isConnected
        ? await sqliteConnection.retrieveConnection(DATABASE_NAME, true)
        : await sqliteConnection.createConnection(
            DATABASE_NAME,
            false,
            'no-encryption',
            1,
            true,
          );

      await database.open();
      return database;
    })();
  }

  try {
    return await androidDatabasePromise;
  } catch (error) {
    androidDatabasePromise = undefined;
    throw error;
  }
}

export async function getMedicines() {
  if (typeof window.medicines?.getAll === 'function') {
    const medicines = await window.medicines.getAll();

    if (!Array.isArray(medicines)) {
      throw new Error('База лекарств вернула данные в неверном формате.');
    }

    return medicines;
  }

  if (Capacitor.getPlatform() === 'android') {
    const database = await getAndroidDatabase();
    const { values } = await database.query(MEDICINES_QUERY);

    if (!Array.isArray(values)) {
      throw new Error('База лекарств вернула данные в неверном формате.');
    }

    return mapMedicines(values);
  }

  throw new Error('Не удалось подключиться к базе лекарств.');
}
