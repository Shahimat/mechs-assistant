---
name: rspack-build
description: Правила сборки и dev-сервера на Rspack для apps/web и apps/cop — конфиги, алиасы путей, загрузчики и порты. Загружай перед правкой rspack.config.js, алиасов в tsconfig.json или правил сборки ассетов.
---

# rspack-build

Rspack — сборщик и dev-сервер обоих приложений, у каждого свой конфиг.

## Конфиги

Конфиг — `apps/<x>/rspack.config.js` в ESM через `defineConfig` из `@rspack/cli`.
Dev-сервер SPA запускается корневой `npm run dev` на порту 3000.
Dev-сервер COP — `npm run dev -w @mechs/cop` на порту 1420; этот порт слушает Tauri.
Production-сборка — корневая `npm run build`, результат в `apps/web/dist/`.
COP собирается командой `npm run build -w @mechs/cop` в `apps/cop/dist/`, дальше упаковывается Tauri.
TS и TSX обрабатывает `builtin:swc-loader`; `ts-loader` не подключайте.
Hot reload — `@rspack/plugin-react-refresh`.

## Алиасы путей

Алиасы `resolve.alias` держите в синхроне с `paths` в `tsconfig.json` того же приложения.
Действующие алиасы — в структуре `repo-map`; новые добавляйте сразу в оба конфига и в её запись.
Данные каталогов подключаются через workspace-пакет `@mechs/shared`, а не через алиас.

## Бандл

`optimization.usedExports` и `sideEffects` включены: MUI tree-shak'ается при именованных импортах (skill `web-ui`).
Изображения попадают в бандл правилом `asset/resource` с contenthash в имени.
