<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => route.meta.title ?? 'Справочник педиатра');
const page = '/'
</script>

<template>
  <header>
    <nav>
      <router-link
        v-if="route.path === '/cures'"
        to="/"
        class="back"
        aria-label="Назад"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m15 5-7 7 7 7" />
        </svg>
      </router-link>
      <router-link v-else to="/"><div class="Icon"></div></router-link>
      <h1 class="header_text">{{ title }}</h1>
    </nav>
  </header>
  <main><RouterView /></main>
</template>

<style scoped>
  
  header {
    width: 100vw;
    min-height: 15vh;
    background-color: #0F766E;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  header > nav {
    width: 55%;
    height: 100%;

    display: inline-flex;

    align-items: center;
    justify-content: space-around;
  }

  nav > h1 {
    font-size: clamp(1.125rem, 4vw, 1.5rem);
    line-height: 1.15;

    font-family: Arial, Helvetica, sans-serif;
    color: white;
  }
  
  .Icon {
    width: 8.5vw;
    height: 8.5vh;

    background-image: url("./media/svg/logo.svg");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  }

  .back {
    box-sizing: border-box;
    width: 8.5vw;
    height: 8.5vw;
    max-width: 36px;
    max-height: 36px;
    border: 2px solid white;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .back svg {
    width: 75%;
    height: 75%;
    stroke: white;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2.5;
  }

  main {
    width: 100vw;
    min-height: 85vh;
  }
</style>

<style>

    .main {
        width: 100%;
    }

</style>
