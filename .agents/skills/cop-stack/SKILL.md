---
name: cop-stack
description: Стек и правила десктоп-клиента COP (apps/cop) — plain React и CSS, локальное состояние, персист tauri-store, таб-шелл без роутера и единственное исключение xstate. Загружай перед правкой любого кода apps/cop и прежде чем переносить в него подходы web.
---

# cop-stack

COP намеренно живёт на другом фронтенд-стеке, чем публичный SPA.
Это узкий десктоп-инструмент, для которого MUI, Zustand и роутер избыточны.
Правила skills `web-ui` и `web-app-code` описывают web и на COP не переносятся автоматически.

## Интерфейс

React 19 + rspack (общее с web), TypeScript strict.
Стили — глобальный `apps/cop/src/App.css` и `apps/cop/src/shell/shell.css`.
Обычный CSS, без CSS-модулей, MUI и `styled()`.
Тема always-dark — тёмная игровая эстетика: слейт-панели, янтарный акцент, беведённые квадратные кнопки.
Она не следует `prefers-color-scheme`.
Иконки — `lucide-react`.
Навигация — таб-шелл на React-состоянии (`activeTab`) без react-router.
Неактивные вью не размонтируются и сохраняют состояние вкладок.
Нативная часть — Tauri-плагины (global-shortcut, store, updater, process, dialog) и Rust-мост.
Команды моста описаны в компоненте `other-cop-native-bridge`.

## Состояние и персист

Состояние — локальные React-хуки; Zustand и IndexedDB не используйте.
Персист — tauri-store (`settings.json`) через адаптер `apps/cop/src/utils/store.ts` (`createStore`).
В обычном браузере (`npm run dev -w @mechs/cop` на macOS) адаптер fallback'ится на `localStorage`.
Так проверяют платформенно-независимые фичи без Tauri-рантайма.
Прямой `new LazyStore(...)` остаётся только у Windows-only фич Главной, для которых браузерный прогон бессмыслен.
Единственное исключение — flow-движок автоматизации на `xstate` (`@xstate/react`).
Событийные флоу — конечный автомат с states, guards, actions и таймерами.
Отступление действует только для движка автоматизации и на прочие фичи COP не распространяется.

## Отношение с web

COP и web — разные приложения под разные задачи и в один бандл не сливаются.
Общий переиспользуемый слой вычленяется в `@mechs/shared` по мере задач COP (skill `monorepo`).
