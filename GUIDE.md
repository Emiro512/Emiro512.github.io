# Як залити сайт на GitHub Pages (покроково)

Структура проєкту:

```
aleksey-site/
├── index.html   ← сторінка і весь текст
├── style.css    ← дизайн та анімації
└── script.js    ← інтерактив (набір тексту, частинки, лічильники)
```

## 1. Підставте свої дані з LinkedIn

Відкрийте `index.html` і знайдіть коментарі `<!-- EDIT -->`:

| Що | Де |
|---|---|
| Ролі в анімації друку | `ROLES` на початку `script.js` |
| Коротке представлення | `<p class="lead">` у hero |
| «About» | секція `#about` (скопіюйте з LinkedIn → About) |
| Цифри | `data-count="5"` у блоці `.stats` |
| Навички | секція `#skills`, `data-level` = 0–100 |
| Досвід та освіта | секція `#experience` (LinkedIn → Experience / Education) |
| Проєкти | секція `#projects`, `href="#"` → посилання на проєкт |
| E-mail | `mailto:you@example.com` у секції `#contact` |
| Фото (за бажанням) | покладіть `photo.jpeg` поруч і додайте `<img src="photo.jpeg">` у hero |

## 2. Перегляньте локально

```bash
cd aleksey-site
python3 -m http.server 8000
```

Відкрийте http://localhost:8000 (або просто двічі клікніть `index.html`).

## 3. Створіть репозиторій на GitHub

1. Зайдіть на https://github.com → **New repository**.
2. Назва:
   - `ВАШ_ЛОГІН.github.io` — тоді адреса буде `https://ВАШ_ЛОГІН.github.io` (найкращий варіант для візитки), **або**
   - будь-яка, наприклад `portfolio` — адреса буде `https://ВАШ_ЛОГІН.github.io/portfolio`.
3. Виберіть **Public**, не додавайте README. Натисніть **Create repository**.

## 4. Завантажте файли

### Варіант А: через термінал

```bash
cd aleksey-site
git init
git add .
git commit -m "Initial commit: personal website"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГІН/НАЗВА_РЕПОЗИТОРІЮ.git
git push -u origin main
```

### Варіант Б: без терміналу

У новому репозиторії натисніть **uploading an existing file**, перетягніть `index.html`, `style.css`, `script.js` → **Commit changes**.

## 5. Увімкніть GitHub Pages

1. Репозиторій → **Settings** → **Pages**.
2. **Source**: *Deploy from a branch*.
3. **Branch**: `main`, папка `/ (root)` → **Save**.
4. Через 1–2 хвилини вгорі сторінки з'явиться посилання на сайт. Статус збірки видно у вкладці **Actions**.

## 6. Оновлення сайту

Змінили файли → виконайте:

```bash
git add .
git commit -m "Update content"
git push
```

Сайт оновиться за хвилину-дві.

## 7. (Опційно) Власний домен

Settings → Pages → **Custom domain** → вкажіть домен, у DNS додайте `CNAME` на `ВАШ_ЛОГІН.github.io`. Увімкніть **Enforce HTTPS**.

## Часті проблеми

- **404** — перевірте, що файл називається саме `index.html` і лежить у корені репозиторію.
- **Немає стилів** — назви `style.css` / `script.js` у `index.html` мають збігатися з іменами файлів (регістр важливий).
- **Старий вигляд** — оновіть сторінку з очищенням кешу (Cmd+Shift+R).
