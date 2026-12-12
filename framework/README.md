# framework: та же форма на React

Третья часть сквозного проекта. Интерфейс тот же, что в `native` и `with-infrastructure`, но собран из компонентов, а состояние хранится в Zustand.

Полное описание проекта, ответы на вопросы и инструкции по остальным частям: [корневой README](../README.md).

## Запуск

```bash
cd framework
corepack enable
yarn install
yarn serve
```

Открыть `http://localhost:5173`.

Команды проверки: `yarn lint`, `yarn typecheck`, `yarn format:check`, `yarn build`.

Правильные данные для входа: `HSEstudent@edu.hse.ru` / `123456`.

## Структура

```
framework/
├── index.html            только div#root и подключение main.tsx
├── src/
│   ├── main.tsx          createRoot, StrictMode
│   ├── App.tsx           страница целиком, пасхалка на логотипе
│   ├── types.ts          LoginData, ValidationResult, StoredLogin, MessageType
│   ├── lib/
│   │   ├── validation.ts проверка email и пароля
│   │   └── storage.ts    sessionStorage
│   ├── store/
│   │   └── loginStore.ts Zustand: состояние формы и логика отправки
│   ├── components/
│   │   ├── Header.tsx    шапка, получает колбэк клика по логотипу
│   │   ├── Footer.tsx    подвал без пропсов
│   │   ├── SocialButton.tsx кнопка соцсети, используется дважды
│   │   ├── InputField.tsx поле с подписью, ошибкой и слотом trailing
│   │   ├── Button.tsx    кнопка входа со спиннером
│   │   └── LoginForm.tsx карточка формы, связывает все части
│   ├── styles/
│   │   └── global.css    стили из with-infrastructure
│   └── vite-env.d.ts     типы Vite
├── vite.config.ts        плагин React, порт, outDir
├── tsconfig.json         strict, jsx: react-jsx
├── eslint.config.js      + eslint-plugin-react и react-hooks
└── .prettierrc           те же настройки, что в with-infrastructure
```

## Что делает каждый модуль

- **main.tsx** монтирует приложение в `#root`. `StrictMode` в разработке намеренно вызывает эффекты дважды.
- **App.tsx** собирает шапку, форму и подвал. Счетчик кликов по логотипу лежит в `useRef`, потому что не влияет на разметку.
- **store/loginStore.ts** единственное место, где живут данные формы: email, пароль, чекбокс, ошибки, сообщение, флаг отправки. Действие `submit` проверяет поля, имитирует запрос задержкой 700 мс, сравнивает с захардкоженной парой и сохраняет данные.
- **InputField.tsx** управляемый компонент: значение и обработчик приходят снаружи. Через `trailing` внутрь поля подставляется кнопка «Показать», поэтому отдельного компонента для пароля нет.
- **Button.tsx** принимает `isLoading` и блокирует себя на время отправки.
- **LoginForm.tsx** подписывается на поля хранилища через селекторы и запускает конфетти только при успехе.
- **lib/** повторяет модули из `with-infrastructure`. Копия сделана намеренно: третья часть должна быть самостоятельной.

## Как проверялось

Сценарии те же, что в предыдущих частях: пустая форма, неверная пара, верная пара с конфетти, восстановление после перезагрузки, кнопка показа пароля, тройной клик по логотипу. Дополнительно проверено, что ошибок в консоли нет.
