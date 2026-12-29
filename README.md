# Meetly — blended-заняття 04

Шаблон командної практики курсу React+Next (модулі 7–8: SEO, продуктивність і автентифікація).
Технічне завдання — на сторінці «Заняття 04 / Завдання» в Notion.

## Підготовка (Team Lead)

1. **Use this template** → **Create a new repository**, тип **Public**.
2. **Settings → Collaborators** → додай учасників команди.

## Запуск (кожен учасник)

```bash
git clone <посилання-на-репозиторій-команди>
cd <назва-репозиторію>
npm install
```

2. Скопіюй `.env.example` у `.env.local`. Адреси бекенда й зображень у ньому вже вписані.
3. `npm run dev`.

Бекенд — [Meetly API](https://meetly-api.goit.study/docs): маршрути, поля й помилки описано у Swagger.

Застосунок відкривається за адресою http://localhost:3000.

## Робота в команді

Драйвер перед своїм етапом:

```bash
git switch main
git pull
git switch -c task-1
```

Після етапу: `git add .`, `git commit -m "Complete task 1"`, `git push -u origin task-1`, Pull Request у `main`. Наступний драйвер починає лише після злиття попереднього PR.

## Що вже є в шаблоні

еталонне рішення заняття 03 (без токена: тепер користувач входить в акаунт), картинка `public/og.jpg` і іконка `app/icon.png`, схема `schemas/auth.ts`, типи `Session`, `User`, `Theme`, форми входу й реєстрації на React Hook Form, розмітка `ThemeToggle`, `UserMenu`, сторінки `(auth)` і `/my`, заготовки сервісів і дій.

Місця для коду позначено коментарями «Задача N». Перед кожним PR: `npm run lint` і `npm run build` без помилок.
