<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => route.meta.title ?? 'Справочник педиатра');
</script>

<template>
  <header>
    <nav>
      <router-link
        v-if="route.path !== '/'"
        to="/"
        class="back"
        aria-label="Назад"
      >
        <div class="BackIcon" aria-hidden="true"></div>
      </router-link>
      <router-link v-else to="/"><div class="Icon"></div></router-link>
      <h1 class="header_text">{{ title }}</h1>
    </nav>
  </header>
  <main><RouterView /></main>
</template>

<style scoped>
header {
  box-sizing: border-box;
  width: 100%;
  min-height: 5rem;
  min-height: clamp(5rem, 12dvh, 6.5rem);
  padding: 0.75rem clamp(1rem, 4vw, 1.5rem);
  background-color: #0f766e;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

header > nav {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.875rem;
}

nav > a {
  flex-shrink: 0;
}

nav > h1 {
  font-size: clamp(1.25rem, 5vw, 1.75rem);
  line-height: 1.2;
  color: white;
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
}

.Icon {
  width: 3rem;
  height: 3rem;

  background-image: url('./media/svg/logo.svg');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}

.back {
  display: block;
  width: 3rem;
  height: 3rem;

  background-image: url('./media/svg/back.svg');
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;
}

main {
  width: 100%;
  min-height: calc(100vh - 5rem);
  min-height: calc(100dvh - 5rem);
}
</style>

<style>
.main {
  width: 100%;
}
</style>
