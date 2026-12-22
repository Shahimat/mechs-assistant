# mechs-assistant

Ассистент игры Мехи.Земля — монорепо (npm workspaces). `apps/web` — публичный
WEB-справочник: карточные каталоги с характеристиками, ценами, прокачкой,
избранным и подсветкой overlay-полей из Google Sheets. `apps/cop` — десктоп-клиент
клана (Tauri, COP). Дальше — калькулятор прокачки, клановый склад, боевой
калькулятор (см. `.oc/goals/goals.yaml`).

Живой прод (apps/web): https://shahimat.github.io/mechs-assistant/

## Стек

React 19 + MUI v7 (Emotion styled) + dnd-kit + Zustand + Rspack + TypeScript strict.
Десктоп — Tauri 2.x. Publish: GitHub Actions → GitHub Pages (apps/web),
Releases (apps/cop).

## Локальный запуск

Монорепо на npm workspaces; `npm install` из корня ставит все воркспейсы.

```sh
npm install
npm run dev      # dev-сервер apps/web на http://localhost:3000
npm run build    # production-сборка apps/web в apps/web/dist/
npm test         # jest
npm run lint     # eslint
```

## Где что лежит

- `apps/web/src/` — исходники WEB-справочника (SPA).
- `apps/cop/` — десктоп-клиент клана (Tauri, COP; Rust — `apps/cop/src-tauri/`).
- `packages/shared/` — скаффолд общего слоя (`@mechs/shared`).
- `data/robots.json` — parsed каталог мехов из вики (первичный источник для build-time merger).
- `data/overrides/robots.yml` — overlay из Google Sheets (авто-кэш, не редактируется вручную).
- `data/icons/mechs/` — иконки мехов из вики (webp).
- `assets/raw/` — исходники изображений (png/jpg/svg — «идеи»; корень репо, alias `@raw`).
- `apps/web/assets/images/` — готовые для прода webp (импорт через alias `@img`).
- `scripts/parser-wiki/` — парсер вики `new.mechs.su`.
- `scripts/parser-google-sheets/` — синк overlay из Google Sheets.
- `scripts/build-data/` — build-time merger `data/*.json` + `data/overrides/*.yml` → `.build/`.
- `.build/` — merged JSON, импортируется в стор (gitignored).
- `MechsEarth/` — локальная ссылка (junction) на папку установленной игры;
  создаётся `npm run setup:game`, в git не попадает. Нужна для чтения файлов
  игры из корня репо.
- `.oc/` — ядро документации: `project.yml`, `index.yml`, `data/` (структуры
  данных — спецификации компонентов, их поведение, карта репозитория),
  `manuals/`, `goals/`.
- `.agents/skills/` — skills проекта и поставленные из источника: правила
  работы, загружаемые по триггеру.
- `AGENTS.md` — точка входа для AI-агента: маршрут чтения и границы проекта.

## Документация

Документация проекта открыта и лежит в репозитории: точка входа для агента —
`AGENTS.md`, карта проекта — `.oc/index.yml`. Мануалы для нетривиальных
процедур — в `.oc/manuals/` (`setup-google-sheets.md`,
`setup-github-workflow.md`, `setup-tauri-updater-signing.md`). PDF-версии мануалов
собираются в `.build/manuals/` командой `npm run build:manuals`.
