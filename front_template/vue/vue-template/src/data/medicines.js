export async function getMedicines() {
  if (typeof window.medicines?.getAll !== 'function') {
    throw new Error('Не удалось подключиться к базе лекарств.');
  }

  const medicines = await window.medicines.getAll();

  if (!Array.isArray(medicines)) {
    throw new Error('База лекарств вернула данные в неверном формате.');
  }

  return medicines;
}
