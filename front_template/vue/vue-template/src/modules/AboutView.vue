

<template>
  
    <section class="about">


        <article>
            <h2>Что это</h2>
            <p>Справочник педиатра - быстрый инструмент для врача на приеме: расчет дозы, поиск препаратов и тренировка клинический знаний.</p>
        </article>

        <article>

            <h2>Источники данных</h2>
            <p>Данные взяты из “Справочника лекарственных препаратов в амбулаторно-поликлинической педиатрии”.</p>

        </article>

        <article>

            <h2>Важно понимать!</h2>
            <p>Справочник носит информационный характер и не заменяет решение врача.<br><br> Перед назначением проверяйте дозировки по инструкции к препарату и действующим клиническим рекомендациям.</p>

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
        padding: 1rem 0;
        gap: 1rem;
    }

    .about article {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;

        align-items: flex-start;
        justify-content: center;

        width: min(80%, 48rem);
        min-height: 20vh;

        text-align: left;

        border: 0.25vh solid rgba(128, 128, 128, 0.4);
        border-radius: 1.5vh;
        
        padding: 1rem;
    }

    article > h2 {
        font-size: clamp(1.5rem, 2.75vw, 1.75rem);
        margin-bottom: 0.5rem;
    }

    article > p {
        font-size: clamp(0.825rem, 2.75vw, 0.95rem);
        line-height: 1.35;
        color: rgba(0, 0, 0, 0.75);
    }   



</style>