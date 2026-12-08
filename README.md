# med_expert
Справочник-тренировка для работы с детьми 

## Сборка Android

В каталоге `front_template/vue/vue-template` выполните:

```bash
npm install
npm run build:android
cd android
bash ./gradlew :app:assembleDebug
```

`build:android` собирает Vue-приложение и синхронизирует проект Capacitor. SQLite-плагин при первом запуске копирует базу из `public/assets/databases/medexpertSQLite.db` в хранилище Android-приложения; исходная база для Android должна лежать в этой папке и иметь суффикс `SQLite.db`.
