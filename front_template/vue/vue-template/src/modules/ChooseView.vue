<template>
  <main>
    <section class="sections">
      <router-link to="/cures" class="routes">
        <section class="route">
          <img class="icon" src="../media/svg/pill.svg" alt="Лекарства" />

          <section>
            <h2>Лекарства</h2>
            <p>
              Поиск препаратов: <br />по группе, международному названию и
              торговому названию
            </p>
          </section>

          <img class="sec_icon" src="../media/svg/section.svg" alt="section" />
        </section>
      </router-link>

      <router-link to="/Calculator" class="routes">
        <section class="route">
          <img
            class="icon"
            src="../media/svg/calculator.svg"
            alt="Калькулятор"
          />

          <section>
            <h2>Калькулятор</h2>
            <p>Расчёт дозы по весу и возрасту ребёнка</p>
          </section>

          <img class="sec_icon" src="../media/svg/section.svg" alt="section" />
        </section>
      </router-link>

      <router-link to="/train" class="routes">
        <section class="route">
          <img class="icon" src="../media/svg/dumbbell.svg" alt="Упражнения" />

          <section>
            <h2>Упражнения</h2>
            <p>Тесты и клинические задачи</p>
          </section>

          <img class="sec_icon" src="../media/svg/section.svg" alt="section" />
        </section>
      </router-link>
    </section>
  </main>

  <footer>
    <h4>
      Этот справочник содержит информацию для медицинских специалистов. Данные
      носят информационный характер и не заменяют клиническое решение врача.
    </h4>

    <section>
      <router-link class="footer_url" to="/about">О справочнике</router-link>
      <router-link class="footer_url" to="/contacts">Контакты</router-link>
    </section>
  </footer>
</template>

<style scoped>
main {
  width: 100%;
  min-height: 26rem;
  min-height: 70vh;
  min-height: 70dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem 0;
}

.sections {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  width: min(90%, 40rem);
  margin: 0 auto 1rem;
  text-decoration: none;
}

.routes {
  box-sizing: border-box;
  width: 100%;
  min-height: 6.5rem;
  padding: 0.75rem;
  border: 1px solid rgba(128, 128, 128, 0.4);
  border-radius: 1rem;
  text-decoration: none;
}

.route {
  width: 100%;
  min-height: 4.875rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.route > section {
  flex: 1;
  min-width: 0;
}

section > h2 {
  color: rgba(0, 0, 0, 0.8);
  margin: 0 0 0.25rem;
  font-size: clamp(1.25rem, 5vw, 1.5rem);
  line-height: 1.2;
  font-weight: 800;
}

section > p {
  margin: 0;
  color: #555;
  font-size: clamp(1rem, 4vw, 1.125rem);
  line-height: 1.35;
}

.icon {
  flex: 0 0 2.75rem;
  width: 2.75rem;
  height: 2.75rem;
}

.sec_icon {
  flex: 0 0 1rem;
  width: 1rem;
  height: 1rem;
}

footer {
  border-top: 3px solid #0f766e;
  padding: 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

footer h4 {
  max-width: 48rem;
  margin: 0 auto 0.75rem;
  font-size: clamp(0.875rem, 3.5vw, 1rem);
  line-height: 1.35;
  color: #555;
}

.footer_url {
  color: #0f766e;
  font-size: 1rem;
  line-height: 1.5;
  text-decoration: none;
  margin: 0.25rem 0.5rem;
  padding: 0.35rem 0.5rem;
}
footer > section {
  width: 100%;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 360px) {
  .sections {
    width: 92%;
    gap: 0.75rem;
  }

  .routes {
    min-height: 6rem;
    padding: 0.625rem;
  }

  .route {
    gap: 0.5rem;
  }

  .icon {
    flex-basis: 2.25rem;
    width: 2.25rem;
    height: 2.25rem;
  }

  .sec_icon {
    flex-basis: 0.75rem;
    width: 0.75rem;
    height: 0.75rem;
  }
}
</style>
