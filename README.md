# Служба доставки

Учебное веб-приложение: Node.js (Express), HTML, Tailwind CSS v4, Firebase (Auth + Firestore).

## Запуск

npm install
npm start
# http://localhost:3000

## Роли

При регистрации пользователю назначается роль `user`. Роль `admin` назначается вручнцю в консоли Firebase

## Структура

- `server.js` — Express-сервер, раздаёт `public`
- `public/index.html` — вход и регистрация
- `public/admin.html` — панель управления заказами
- `public/css/index.css` — Tailwind v4 `@theme` + шрифт Inter
- `public/js/` — конфиг Firebase и логика страниц