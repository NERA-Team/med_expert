<template>
  <section class="about">
    <article>
      <h2>Что это</h2>
      <p>
        Справочник педиатра - быстрый инструмент для врача на приеме: расчет
        дозы, поиск препаратов и тренировка клинический знаний.
      </p>
    </article>

    <article>
      <h2>Источники данных</h2>
      <p>
        Данные взяты из “Справочника лекарственных препаратов в
        амбулаторно-поликлинической педиатрии”.
      </p>
    </article>

    <article>
      <h2>Важно понимать!</h2>
      <p>
        Справочник носит информационный характер и не заменяет решение врача.<br /><br />
        Перед назначением проверяйте дозировки по инструкции к препарату и
        действующим клиническим рекомендациям.
      </p>
    </article>
  </section>
</template>

<style scoped>
.about {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  width: 100%;
  min-height: 60vh;
  min-height: 60dvh;
  padding: 1rem 0.75rem;
  gap: 0.875rem;
}

.about article {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;

  align-items: flex-start;
  justify-content: center;

  width: min(100%, 48rem);
  min-height: 0;

  text-align: left;

  border: 1px solid rgba(128, 128, 128, 0.4);
  border-radius: 1rem;

  padding: 1rem;
}

article > h2 {
  font-size: clamp(1.375rem, 5vw, 1.625rem);
  line-height: 1.25;
  margin: 0 0 0.5rem;
}

article > p {
  font-size: clamp(1rem, 4vw, 1.125rem);
  line-height: 1.5;
  margin: 0;
  color: #333;
}
</style>
