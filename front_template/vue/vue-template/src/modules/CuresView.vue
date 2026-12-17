<script setup>
import { computed, onMounted, ref } from 'vue';
import { getMedicines } from '../data/medicines';
import byGlobalIcon from '../media/svg/byGlobal.svg';
import byGroupIcon from '../media/svg/byGroup.svg';
import byTorgIcon from '../media/svg/byTorg.svg';

const modes = [
  {
    id: 'group',
    label: 'По группе',
    shortLabel: 'Группа',
    field: 'group',
    icon: byGroupIcon,
    placeholder: 'Поиск по группе',
  },
  {
    id: 'international',
    label: 'По международному названию',
    shortLabel: 'МНН',
    field: 'activeSubstance',
    icon: byGlobalIcon,
    placeholder: 'Поиск по названию препарата',
  },
  {
    id: 'trade',
    label: 'По торговому названию',
    shortLabel: 'Торговое',
    field: 'tradeName',
    icon: byTorgIcon,
    placeholder: 'Поиск по торговому названию',
  },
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
      ? `${visibleNames} и ещё ${tradeNames.length - 2}`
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
        :class="[mode.id, { active: activeMode === mode.id }]"
        type="button"
        :aria-pressed="activeMode === mode.id"
        :aria-label="mode.label"
        @click="activeMode = mode.id"
      >
        <img class="icon" :src="mode.icon" alt="" aria-hidden="true" />
        <span class="mode-label-full">{{ mode.label }}</span>
        <span class="mode-label-short">{{ mode.shortLabel }}</span>
      </button>
    </nav>

    <label class="search">
      <img src="../media/svg/search.svg" alt="" aria-hidden="true" />
      <input
        v-model="searchQuery"
        type="search"
        :placeholder="selectedMode.placeholder"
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
        class="group"
      >
        <h2>{{ letter }}</h2>
        <article
          v-for="medicine in entries"
          :key="medicine.id"
          class="medicine"
        >
          <button
            class="item"
            type="button"
            :aria-expanded="selectedMedicineId === medicine.id"
            @click="toggleMedicine(medicine.id)"
          >
            <span class="names">
              <strong>{{ medicine.name }}</strong>
              <small v-if="getSecondaryName(medicine)">
                {{ getSecondaryName(medicine) }}
              </small>
            </span>
            <span
              class="arrow"
              :class="{ open: selectedMedicineId === medicine.id }"
            >
              <img src="../media/svg/section.svg" alt="" />
            </span>
          </button>
          <section v-if="selectedMedicineId === medicine.id" class="details">
            <section
              v-for="product in medicine.products"
              :key="product.id"
              class="variant"
            >
              <p class="variant-name">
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
  gap: 1rem;
  height: calc(100vh - 5rem);
  height: calc(100dvh - 5rem);
  min-height: 0;
  padding: 1rem clamp(1rem, 4vw, 1.5rem);
  color: #333;
  font-family: Arial, Helvetica, sans-serif;
}

.modes {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
}

.mode {
  min-width: 0;
  min-height: 5.5rem;
  padding: 0.5rem 0.25rem;
  border: 2px solid #0f766e;
  border-radius: 0.875rem;
  background: white;
  color: #222;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  font-size: clamp(0.875rem, 3.8vw, 1rem);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  cursor: pointer;
}

.mode-label-short {
  display: none;
}

.mode.active {
  background: #0f766e;
  color: white;
}

.icon {
  width: 1.625rem;
  height: 1.625rem;
}

.mode.group:not(.active) .icon {
  filter: brightness(0);
}

.mode.international.active .icon,
.mode.trade.active .icon {
  filter: brightness(0) invert(1);
}

.search {
  box-sizing: border-box;
  align-self: center;
  width: 100%;
  height: 3.25rem;
  min-height: 3.25rem;
  padding: 0 0.875rem;
  border: 1px solid #c4c4c4;
  border-radius: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.search img {
  width: 1.25rem;
  height: 1.25rem;
}

.search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: #333;
  font: inherit;
  font-size: 1rem;
}

.search input::placeholder {
  color: #c4c4c4;
  font-weight: 600;
}

.results {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.group + .group {
  margin-top: 1rem;
}

.group h2 {
  margin: 0;
  padding: 0 0.5rem 0.5rem;
  border-bottom: 1px solid #c4c4c4;
  font-size: clamp(1.5rem, 7vw, 2rem);
}

.medicine {
  border-bottom: 1px solid #c4c4c4;
}

.medicine:hover > .arrow {
  transform: scale(1.1);
}

.item {
  box-sizing: border-box;
  width: 100%;
  min-height: 4rem;
  padding: 0.75rem;
  border: 0;
  background: white;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  text-align: left;
  cursor: pointer;
}

.names {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.names strong {
  font-size: clamp(1.125rem, 4.8vw, 1.375rem);
  font-weight: 700;
  line-height: 1.3;
}

.names small {
  color: #777;
  font-size: 0.9375rem;
  line-height: 1.35;
}

.arrow {
  flex: 0 0 auto;
  transition: transform 135ms ease-in-out;
}

.arrow img {
  display: block;
  width: 0.75rem;
  height: 1rem;
}

.arrow.open {
  transform: rotate(90deg);
}

.details {
  margin: 0;
  padding: 0.5rem 0.75rem 1rem;
  font-size: 1rem;
  line-height: 1.45;
}

.details dl {
  margin: 0;
}

.details div + div {
  margin-top: 0.75rem;
}

.variant + .variant {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid #ddd;
}

.variant-name {
  margin: 0 0 0.5rem;
  font-weight: 700;
}

.details dt {
  color: #777;
}

.details dd {
  margin: 0.25rem 0 0;
  line-height: 1.4;
}

.state {
  margin: 0.5rem 0;
  color: #777;
  font-size: 1rem;
  text-align: center;
}

.state--error {
  color: #b42318;
}

@media (max-width: 360px) {
  .cures {
    gap: 0.75rem;
    padding: 0.75rem;
  }

  .mode {
    min-height: 4.5rem;
    font-size: 0.9375rem;
  }

  .mode-label-full {
    display: none;
  }

  .mode-label-short {
    display: inline;
  }
}
</style>
