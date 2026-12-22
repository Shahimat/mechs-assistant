// @mechs/shared — общий слой монорепо, владелец data-слоя.
// Рукописные типы каталогов (единый контракт) + merged-generated данные
// (`as const satisfies readonly T[]`, эмит scripts/build-data). Оба
// приложения (apps/web, apps/cop) потребляют данные и типы только отсюда.
export * from './types';
export * from './generated';
