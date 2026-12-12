# with-infrastructure: та же форма на Vite и TypeScript

Вторая часть сквозного проекта. Интерфейс перенесен из `native` без изменений, но проект получил сборщик, типы, линтер и форматтер.

Полное описание проекта, ответы на вопросы и инструкции по остальным частям: [корневой README](../README.md).

## Запуск

```bash
cd with-infrastructure
corepack enable
yarn install
yarn serve
```

Открыть `http://localhost:5173`.

Команды проверки: `yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn build`.

Правильные данные для входа: `HSEstudent@edu.hse.ru` / `123456`.

## Структура

```
with-infrastructure/
├── index.html            точка входа Vite, подключает src/main.ts
├── src/
│   ├── main.ts           поиск элементов, обработчики, загрузка кнопки, конфетти
│   ├── validation.ts     чистые функции проверки email и пароля
│   ├── storage.ts        сохранение и чтение sessionStorage
│   ├── types.ts          LoginData, ValidationResult, StoredLogin
│   ├── style.css         стили из native
│   └── vite-env.d.ts     типы Vite для импорта CSS
├── vite.config.ts        порт 5173, outDir dist, sourcemap
├── tsconfig.json         strict, noEmit, moduleResolution bundler
├── eslint.config.js      flat-конфиг: JS, TS, prettier
├── .prettierrc           отступ 4, ширина 100, двойные кавычки
├── .editorconfig         правила для редактора
├── .yarnrc.yml           nodeLinker: node-modules
├── .nvmrc                версия Node
└── package.json          зависимости, скрипты, engines
```

## Что делает каждый модуль

- **main.ts** собирает приложение: находит элементы через `getElement`, вешает обработчики, управляет состоянием загрузки кнопки и запускает конфетти.
- **validation.ts** не знает про DOM. Принимает строку, возвращает `{ message, isValid }`. Поэтому функцию легко проверить отдельно.
- **storage.ts** прячет всю работу с sessionStorage: запись, чтение с проверкой, что в хранилище лежит нужный объект, и удаление.
- **types.ts** описывает данные приложения. Компоненты импортируют типы через `import type`.
- **vite.config.ts** минимальный: порт, папка сборки, sourcemap.
- **tsconfig.json** включает строгие проверки. `noEmit` потому что файлы собирает Vite, TypeScript только проверяет типы.
- **eslint.config.js** подключает рекомендованные правила JS и TS, браузерные globals и отключает конфликтующие с Prettier правила.

## Как проверялось

Все сценарии прогнаны в браузере: пустая форма, неверная пара, верная пара с конфетти, восстановление данных после перезагрузки, кнопка показа пароля, тройной клик по логотипу. Ошибок в консоли нет.
