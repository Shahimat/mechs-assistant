---
name: web-app-code
description: Правила кода WEB-справочника (apps/web) вне визуальной части — TypeScript, импорты, состояние на Zustand, серверные данные через TanStack Query и тесты Jest. Загружай перед правкой сторов, hook'ов, утилит и тестов apps/web и при добавлении или проверке типов.
---

# web-app-code

Правила действуют для кода `apps/web`. Интерфейс — skill `web-ui`, сборка и алиасы — skill `rspack-build`.

## TypeScript

Настройки strict — в корневом `tsconfig.base.json`, приложение наследует их через `extends`.
`any` не используйте: неизвестное на границе — `unknown` с явной проверкой типа, для props MUI — `ComponentProps<...>`.
Приведения `x as T` в `apps/web/src` запрещены правилом ESLint `consistent-type-assertions`.
`as const` и `satisfies` разрешены.
Исключения — `apps/web/src/stores/indexedDBMiddleware.ts` (generic-мост Zustand и IndexedDB) и тестовая инфраструктура.
Данные каталогов импортируйте как типизированные const из `@mechs/shared`, без каста в сторах.
Приведения молча гасят рассинхрон данных и типа, который ловит build-time gate пакета shared.

## Импорты

В `apps/*/src` импортируйте только через алиасы `@/…`: относительные `../` запрещены правилом `no-restricted-imports`.
Соседние `./` разрешены.
Действующие алиасы — в структуре `repo-map`; их состав держится в синхроне по skill `rspack-build`.
В `scripts/**` alias-инфраструктуры нет, локальные `../` допустимы.

## Состояние

Zustand — единственное глобальное состояние клиента.
Действия описывайте прямо в `create(...)`, обновление через `set` атомарно.
Побочные эффекты вне того, что сохраняет middleware, недопустимы.
`devtools` middleware обязателен.
Персистенция — через собственный `apps/web/src/stores/indexedDBMiddleware.ts` с гидратацией и явными `persistKeys`.
`zustand/middleware` persist для полей проекта не применяйте без явного согласования.
Слайсы заводите, если один стор вырастет до нескольких доменов.

## Серверные данные

Серверные данные — через TanStack Query v5 (провайдер подключён в `apps/web/src/index.tsx`).
Ключи запросов стройте через Query Key Factory — фабрику ключей на домен.
Состояния загрузки показывайте средствами MUI (`CircularProgress`, `Skeleton`).

## Тесты

Тесты — Jest + React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`).
Setup — `apps/web/src/setupTests.ts`.
Компоненты оборачивайте в `ThemeProvider` с проектной темой (`apps/web/src/theme.ts`).
Элементы ищите через `screen.getByText` и `getByRole`, а не по классам MUI.
Компонент со стором тестируйте с моком стора или с реальным стором и сбросом состояния между тестами.
Целевое покрытие критичного кода — выше 80%; это ориентир, а не самоцель.
