<script setup>
import { computed, onMounted, ref } from 'vue';
import { getMedicines } from '../data/medicines';

const modes = [
  { id: 'group', label: 'По группе', field: 'group' },
  {
    id: 'international',
    label: 'По международному названию',
    field: 'activeSubstance',
  },
  { id: 'trade', label: 'По торговому названию', field: 'tradeName' },
];

const activeMode = ref('international');
const searchQuery = ref('');
const medicines = ref([]);
const selectedMedicineId = ref(null);
const isLoading = ref(true);
const errorMessage = ref('');

const selectedMode = computed(
  () => modes.find((mode) => mode.id === activeMode.value) ?? modes[1],
);

function getDisplayName(medicine) {
  return medicine[selectedMode.value.field] ?? '';
}

const groupedMedicines = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase('ru');
  const medicinesByName = new Map();

  for (const medicine of medicines.value) {
    const searchableName = getDisplayName(medicine);

    if (!searchableName.toLocaleLowerCase('ru').includes(query)) {
      continue;
    }

    const name = searchableName || 'Без группы';
    const key = name.toLocaleLowerCase('ru');

    if (!medicinesByName.has(key)) {
      medicinesByName.set(key, {
        id: `${activeMode.value}:${key}`,
        name,
        products: [],
      });
    }

    medicinesByName.get(key).products.push(medicine);
  }

  const letters = new Map();
  const entries = [...medicinesByName.values()].sort((first, second) =>
    first.name.localeCompare(second.name, 'ru', { sensitivity: 'base' }),
  );

  for (const medicine of entries) {
    const letter =
      medicine.name.trim().charAt(0).toLocaleUpperCase('ru') || '#';

    if (!letters.has(letter)) {
      letters.set(letter, []);
    }

    letters.get(letter).push(medicine);
  }

  return [...letters.entries()].sort(([first], [second]) =>
    first.localeCompare(second, 'ru'),
  );
});

function getSecondaryName(medicine) {
  if (activeMode.value === 'international') {
    const tradeNames = [
      ...new Set(medicine.products.map((product) => product.tradeName)),
    ];
    const visibleNames = tradeNames.slice(0, 2).join(', ');

    return tradeNames.length > 2
      ? `${visibleNames} и еще ${tradeNames.length - 2}`
      : visibleNames;
  }

  if (activeMode.value === 'trade') {
    return medicine.products[0].activeSubstance;
  }

  const substanceCount = new Set(
    medicine.products.map((product) => product.activeSubstance),
  ).size;
  const lastDigit = substanceCount % 10;
  const lastTwoDigits = substanceCount % 100;
  const noun =
    lastTwoDigits >= 11 && lastTwoDigits <= 14
      ? 'препаратов'
      : lastDigit === 1
        ? 'препарат'
        : lastDigit >= 2 && lastDigit <= 4
          ? 'препарата'
          : 'препаратов';

  return `${substanceCount} ${noun}`;
}

function toggleMedicine(id) {
  selectedMedicineId.value = selectedMedicineId.value === id ? null : id;
}

onMounted(async () => {
  try {
    medicines.value = await getMedicines();
  } catch (error) {
    errorMessage.value = error.message || 'Не удалось загрузить лекарства.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <section class="cures">
    <nav class="modes" aria-label="Режим поиска лекарств">
      <button
        v-for="mode in modes"
        :key="mode.id"
        class="mode"
        :class="{ 'mode--active': activeMode === mode.id }"
        type="button"
        :aria-pressed="activeMode === mode.id"
        @click="activeMode = mode.id"
      >
        <svg
          v-if="mode.id === 'group'"
          class="mode__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M6 2.75h8l4 4v14.5H6z" />
          <path d="M14 2.75v4h4M9 12h6M9 16h6" />
        </svg>
        <svg
          v-else-if="mode.id === 'international'"
          class="mode__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.25" />
          <path
            d="M2.9 12h18.2M12 2.75c2.35 2.5 3.55 5.58 3.55 9.25S14.35 18.75 12 21.25C9.65 18.75 8.45 15.67 8.45 12S9.65 5.25 12 2.75Z"
          />
        </svg>
        <svg
          v-else
          class="mode__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M3 8h18M5 8l7-4 7 4M5 20h14M7 8v9M12 8v9M17 8v9" />
        </svg>
        <span>{{ mode.label }}</span>
      </button>
    </nav>

    <label class="search">
      <img src="../media/svg/search.svg" alt="" aria-hidden="true" />
      <input
        v-model="searchQuery"
        type="search"
        :placeholder="`Поиск ${selectedMode.id === 'group' ? 'по группе' : selectedMode.id === 'trade' ? 'по торговому названию' : 'по названию препарата'}`"
        aria-label="Поиск лекарств"
      />
    </label>

    <p v-if="errorMessage" class="state state--error" role="alert">
      {{ errorMessage }}
    </p>
    <p v-else-if="isLoading" class="state" role="status">
      Загружаем лекарства…
    </p>
    <p v-else-if="groupedMedicines.length === 0" class="state">
      Ничего не найдено.
    </p>

    <section v-else class="results" aria-label="Список лекарств">
      <section
        v-for="[letter, entries] in groupedMedicines"
        :key="letter"
        class="letter-group"
      >
        <h2 class="letter">{{ letter }}</h2>
        <article
          v-for="medicine in entries"
          :key="medicine.id"
          class="medicine"
        >
          <button
            class="medicine__toggle"
            type="button"
            :aria-expanded="selectedMedicineId === medicine.id"
            @click="toggleMedicine(medicine.id)"
          >
            <span class="medicine__names">
              <span class="medicine__name">
                {{ medicine.name }}
              </span>
              <span
                v-if="getSecondaryName(medicine)"
                class="medicine__secondary"
              >
                {{ getSecondaryName(medicine) }}
              </span>
            </span>
            <span
              class="medicine__arrow"
              :class="{
                'medicine__arrow--open': selectedMedicineId === medicine.id,
              }"
              aria-hidden="true"
            ></span>
          </button>
          <section
            v-if="selectedMedicineId === medicine.id"
            class="medicine__details"
          >
            <section
              v-for="product in medicine.products"
              :key="product.id"
              class="medicine__variant"
            >
              <p class="medicine__variant-name">
                {{ product.tradeName }} — {{ product.dosageForm }}
              </p>
              <dl>
                <div>
                  <dt>Международное название</dt>
                  <dd>{{ product.internationalName }}</dd>
                </div>
                <div v-if="product.dosingRegimen">
                  <dt>Режим дозирования</dt>
                  <dd>{{ product.dosingRegimen }}</dd>
                </div>
                <div v-if="product.treatmentCourse">
                  <dt>Курс лечения</dt>
                  <dd>{{ product.treatmentCourse }}</dd>
                </div>
              </dl>
            </section>
          </section>
        </article>
      </section>
    </section>
  </section>
</template>

<style scoped>
.cures {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 2.5vh;
  height: 85vh;
  padding: 2.5vh 4vw 3vh;
  color: #333;
  font-family: Arial, Helvetica, sans-serif;
}

.modes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 3vw;
}

.mode {
  min-width: 0;
  min-height: 9vh;
  padding: 1vh 1vw;
  border: 0.6vw solid #0f766e;
  border-radius: 2.5vw;
  background: white;
  color: #222;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.7vh;
  font-size: clamp(9px, 2.4vw, 13px);
  font-weight: 700;
  line-height: 1.15;
  text-align: center;
  cursor: pointer;
}

.mode--active {
  background: #0f766e;
  color: white;
}

.mode__icon {
  width: 7vw;
  height: 7vw;
  max-width: 28px;
  max-height: 28px;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.search {
  box-sizing: border-box;
  align-self: center;
  width: 84%;
  height: 4.5vh;
  min-height: 32px;
  padding: 0 2.5vw;
  border: 1px solid #c4c4c4;
  border-radius: 2vw;
  display: flex;
  align-items: center;
  gap: 1.5vw;
}

.search img {
  width: 4vw;
  height: 4vw;
  max-width: 16px;
  max-height: 18px;
}

.search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #333;
  font: inherit;
  font-size: clamp(11px, 3vw, 15px);
}

.search input::placeholder {
  color: #c4c4c4;
  font-weight: 600;
}

.results {
  min-height: 0;
  overflow-y: auto;
}

.letter-group + .letter-group {
  margin-top: 1.5vh;
}

.letter {
  margin: 0;
  padding: 0 1.5vw 1vh;
  border-bottom: 1px solid #c4c4c4;
  font-size: clamp(22px, 7vw, 32px);
}

.medicine {
  border-bottom: 1px solid #c4c4c4;
}

.medicine__toggle {
  width: 100%;
  min-height: 6.5vh;
  padding: 1.2vh 3vw 1.2vh 6vw;
  border: 0;
  background: white;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3vw;
  text-align: left;
  cursor: pointer;
}

.medicine__names {
  display: flex;
  flex-direction: column;
  gap: 0.4vh;
}

.medicine__name {
  font-size: clamp(12px, 3.4vw, 16px);
  font-weight: 700;
}

.medicine__secondary {
  color: #777;
  font-size: clamp(10px, 2.8vw, 13px);
}

.medicine__arrow {
  width: 0;
  height: 0;
  flex: 0 0 auto;
  border-top: 1.6vw solid transparent;
  border-bottom: 1.6vw solid transparent;
  border-left: 1.8vw solid #0f766e;
  transition: transform 150ms ease;
}

.medicine__arrow--open {
  transform: rotate(90deg);
}

.medicine__details {
  margin: 0;
  padding: 0.5vh 6vw 2vh;
  font-size: clamp(11px, 3vw, 14px);
}

.medicine__details dl {
  margin: 0;
}

.medicine__details div + div {
  margin-top: 1vh;
}

.medicine__variant + .medicine__variant {
  margin-top: 2vh;
  padding-top: 1.5vh;
  border-top: 1px solid #ddd;
}

.medicine__variant-name {
  margin: 0 0 1vh;
  font-weight: 700;
}

.medicine__details dt {
  color: #777;
}

.medicine__details dd {
  margin: 0.3vh 0 0;
  line-height: 1.4;
}

.state {
  margin: 1vh 0;
  color: #777;
  font-size: clamp(13px, 3.5vw, 16px);
  text-align: center;
}

.state--error {
  color: #b42318;
}
</style>
