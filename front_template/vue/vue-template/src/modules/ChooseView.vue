
<template>
    <main>

        <section class="sections">

            <router-link to="/cures" class="routes">
                <section class="route">

                    <img class="icon" src="../media/svg/pill.svg" alt="Лекарства">

                    <section>

                        <h2>Лекарства</h2>
                        <p>Поиск препаратов: <br>по группе, международному названию и торговому названию</p>

                    </section>

                    <img class="sec_icon" src="../media/svg/section.svg" alt="section">

                </section>
            </router-link>

            <router-link to="/Calculator" class="routes">
                <section class="route">

                    <img class="icon" src="../media/svg/calculator.svg" alt="Калькулятор">

                    <section>

                        <h2>Калькулятор</h2>
                        <p>Расчёт дозы по весу и возрасту ребёнка</p>

                    </section>

                    <img class="sec_icon" src="../media/svg/section.svg" alt="section">

                </section>
            </router-link>

            <router-link to="/train" class="routes">
                <section class="route">

                    <img class="icon" src="../media/svg/dumbbell.svg" alt="Упражнения">

                    <section>

                        <h2>Упражнения</h2>
                        <p>Тесты и клинические задачи</p>

                    </section>

                    <img class="sec_icon" src="../media/svg/section.svg" alt="section">

                </section>
            </router-link>

        </section>

    </main>

    <footer>

        <h4>Этот справочник содержит информацию для медицинских специалистов. 
           Данные носят информационный характер и не заменяют клиническое решение врача.</h4>

        
        <section>
            <router-link class="footer_url" to="/about">О справочнике</router-link>
            <router-link class="footer_url" to="/contacts">Контакты</router-link>
        </section>

    </footer>
</template>

<style scoped>

    main {
        width: 100%;
        height: 70vh;
        display: flex;

        flex-direction: column;
        
        align-items: center;
        justify-content: center;
    }

    .search {
        height: 20%;
        width: 60%;
        
        border: 0.25vh solid rgba(128, 128, 128, 0.4);
        border-radius: 1.5vh;
    }

    .sections {

        display: flex;
        flex-direction: column;

        justify-content: space-between;

        height: 80%;
        width: 80%;

        margin-bottom: 5%;
        text-decoration: none;
    }

    .routes {

        box-sizing: border-box;
        height: 30%;
        width: 100%;

        display: flex;
        justify-content: center;
        align-items: center;

        border: 0.25vh solid rgba(128, 128, 128, 0.4);
        border-radius: 1.5vh;

        text-decoration: none;
    }

    .route {

        width: 90%;
        height: 100%;

        display: flex;
        align-items: center;
        justify-content: space-between;

    }

    .route > section {
        width: 70%;
    }

    section > h2 {
        color: rgba(0, 0, 0, 0.8);
        font-size: clamp(1.125rem, 4.5vw, 1.375rem);
        line-height: 1.2;
        font-weight: 800;
    }

    section > p {
        color: #c4c4c4;
        font-size: clamp(0.8125rem, 3.5vw, 1rem);
        line-height: 1.35;
    }

    .icon {
        width: 10vw;
        height: 10vh;
    }

    .sec_icon {
        width: 2.5vw;
        height: 2.5vh;
    }


    footer {
        border-top: 0.5vh solid #0F766E;

        display: flex;
        flex-direction: column;

        justify-content: space-around;
        align-items: center;
        text-align: center;
    }

    footer h4 {
        max-width: 92%;
        margin: 0.5rem auto;
        font-size: clamp(0.825rem, 2.75vw, 0.95rem);
        line-height: 1.35;
        color: rgba(0, 0, 0, 0.35)
    }

    .footer_url {
        color: #0F766E;
        font-size: clamp(0.825rem, 2.75vw, 0.95rem);
        line-height: 1.35;
        text-decoration: none;
        margin: 0.25rem;
    }
    footer > section {
        width: 100%;
        display: flex;
        justify-content: flex-end;
    }
</style>