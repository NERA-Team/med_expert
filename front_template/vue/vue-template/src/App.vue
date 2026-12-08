<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const title = computed(() => route.meta.title ?? 'Справочник педиатра');
</script>

<template>
  <header>
    <nav>
      <router-link v-if="route.path !== '/'" to="/" class="back" aria-label="Назад">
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
    min-height: 15vh;
    padding: 0.75rem 1rem;
    background-color: #0F766E;
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }

  header > nav {
    width: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
  }

  nav > a {
    flex-shrink: 0;
  }

  nav > h1 {
    font-size: clamp(1.125rem, 4vw, 1.5rem);
    line-height: 1.15;
    font-family: Arial, Helvetica, sans-serif;
    color: white;
    min-width: 0;
    margin: 0;
    overflow-wrap: anywhere;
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
    width: 8.5vw;
    height: 8.5vh;
    
    background-image: url("./media/svg/back.svg");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;

  }

  main {
    width: 100%;
    min-height: 85vh;
  }
</style>

<style>

    .main {
        width: 100%;
    }

</style>
