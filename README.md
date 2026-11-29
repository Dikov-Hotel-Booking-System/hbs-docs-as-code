# 📚 Hbs-docs-as-code

> Портал документации Hotel Booking System

---

## 📌 Описание

Документация хранится рядом с кодом сервисов и обновляется через запросы на слияние в их репозиториях. Docusaurus собирает `README.md` и Markdown из `docs/` ветки `master` четырёх сервисов в единый портал с навигацией и Mermaid-диаграммами. Ссылки на исходный код ведут к той же ревизии на GitHub, из которой взяты документы.

Название страницы берётся из заголовка `#` исходного Markdown. Новые файлы в `docs/` появляются в навигации при следующей сборке после слияния в `master`.

---

## 📘 Документация по процессам

- ### [GitHub Flow](docs/github_flow.md)

---

## 🛠️ Стек технологий

- Node.js 24 и pnpm
- Docusaurus и Mermaid
- Nginx, Docker и GitHub Actions

---

## 🚀 Локальный запуск на Windows

Понадобятся Docker Desktop и интернет. В IntelliJ IDEA нажать ▶ у блока ниже или выполнить команду из корня проекта.

```powershell
.\start-docs.cmd
```

После завершения команды [открыть портал документации](http://localhost:8081/).

Чтобы остановить портал, выполнить `docker compose down` из корня проекта.

---

## 🔗 Полезные ссылки

| Ссылка | Примечание |
|--------|------------|
| [Репозиторий](https://github.com/Dikov-Hotel-Booking-System/hbs-docs-as-code) | Исходный код сервиса |
| [GitHub Actions](https://github.com/Dikov-Hotel-Booking-System/hbs-docs-as-code/actions) | Запуски CI |
