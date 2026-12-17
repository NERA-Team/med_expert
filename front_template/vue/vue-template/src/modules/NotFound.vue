<template>
  <section>
    <div class="img" alt="404 NOTFOUND"></div>
    <h1>Ой!</h1>
  </section>
  <section>
    <h2>Кажется, такой страницы нет!</h2>
    <p>
      Вернёмся на <router-link to="/" class="pp">главную страницу?</router-link>
    </p>
  </section>
</template>

<style scoped>
section {
  display: flex;

  flex-direction: column;
  align-items: center;
}

.img {
  width: 35vw;
  height: 35vh;

  background-image: url('../media/png/404.png');

  background-repeat: no-repeat;
  background-size: contain;
}

* {
  font-family: Arial, Helvetica, sans-serif;
  color: black;
}

h1 {
  font-size: clamp(2rem, 9vw, 2.75rem);
  line-height: 1.1;
}

h2 {
  font-size: clamp(1.375rem, 5.5vw, 1.75rem);
  line-height: 1.2;
  text-align: center;
}

p {
  font-size: clamp(1rem, 4.5vw, 1.125rem);
  line-height: 1.35;
  text-align: center;
}

p > .pp {
  color: #0f766e;
}
</style>
