<template>
  <div class="home-page">
    <main class="home-content">
      <section class="sections">
        <router-link to="/cures" class="routes">
          <section class="route">
            <img class="icon" src="../media/svg/pill.svg" alt="" />

            <section class="route-copy">
              <h2>Лекарства</h2>
              <p>Поиск по названию или группе препаратов</p>
            </section>

            <img class="sec_icon" src="../media/svg/section.svg" alt="" />
          </section>
        </router-link>

        <router-link to="/Calculator" class="routes">
          <section class="route">
            <img class="icon" src="../media/svg/calculator.svg" alt="" />

            <section class="route-copy">
              <h2>Калькулятор</h2>
              <p>Расчёт дозы по весу и возрасту ребёнка</p>
            </section>

            <img class="sec_icon" src="../media/svg/section.svg" alt="" />
          </section>
        </router-link>

        <router-link to="/train" class="routes">
          <section class="route">
            <img class="icon" src="../media/svg/dumbbell.svg" alt="" />

            <section class="route-copy">
              <h2>Упражнения</h2>
              <p>Тесты и клинические задачи</p>
            </section>

            <img class="sec_icon" src="../media/svg/section.svg" alt="" />
          </section>
        </router-link>
      </section>
    </main>

    <footer>
      <h4>
        Информация для медицинских специалистов. Не заменяет клиническое решение
        врача.
      </h4>

      <section>
        <router-link class="footer_url" to="/about">О справочнике</router-link>
        <router-link class="footer_url" to="/contacts">Контакты</router-link>
      </section>
    </footer>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.home-content {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1rem;
}

.sections {
  display: flex;
  flex-direction: column;
  gap: clamp(0.5rem, 1.5dvh, 0.875rem);
  width: min(100%, 40rem);
  margin: 0 auto;
  text-decoration: none;
}

.routes {
  width: 100%;
  min-height: 5.5rem;
  padding: 0.75rem;
  border: 1px solid #b8b8b8;
  border-radius: 1rem;
  text-decoration: none;
}

.route {
  width: 100%;
  min-height: 4rem;
  display: flex;
  align-items: center;
  gap: 0.875rem;
}

.route-copy {
  flex: 1;
  min-width: 0;
}

.route-copy > h2 {
  color: rgba(0, 0, 0, 0.8);
  margin: 0 0 0.25rem;
  font-size: clamp(1.375rem, 5vw, 1.5rem);
  line-height: 1.2;
  font-weight: 800;
}

.route-copy > p {
  margin: 0;
  color: #333;
  font-size: clamp(1.0625rem, 4.2vw, 1.125rem);
  line-height: 1.4;
}

.icon {
  flex: 0 0 3rem;
  width: 3rem;
  height: 3rem;
}

.sec_icon {
  flex: 0 0 1.25rem;
  width: 1.25rem;
  height: 1.25rem;
}

footer {
  flex: 0 0 auto;
  border-top: 3px solid #0f766e;
  padding: 0.5rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

footer h4 {
  max-width: 48rem;
  margin: 0 auto 0.375rem;
  font-size: 1rem;
  line-height: 1.4;
  color: #444;
}

.footer_url {
  color: #0f766e;
  font-size: 1rem;
  line-height: 1.4;
  text-decoration: none;
  margin: 0.125rem 0.25rem;
  padding: 0.375rem 0.5rem;
}

footer > section {
  width: 100%;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 360px) {
  .routes {
    padding: 0.625rem;
  }

  .route {
    gap: 0.625rem;
  }

  .icon {
    flex-basis: 2.75rem;
    width: 2.75rem;
    height: 2.75rem;
  }

  .sec_icon {
    flex-basis: 1rem;
    width: 1rem;
    height: 1rem;
  }
}

@media (max-height: 700px) {
  .home-content {
    padding-block: 0.5rem;
  }

  .sections {
    gap: 0.5rem;
  }

  .routes {
    min-height: 5rem;
    padding-block: 0.5rem;
  }

  footer {
    padding-block: 0.375rem;
  }
}
</style>
