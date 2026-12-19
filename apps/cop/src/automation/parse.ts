import { load } from 'js-yaml';

// Парсит текст YAML в сырую структуру. Бросает при синтаксической ошибке —
// вызывающий (loader) ловит и уводит в мягкий фолбэк.
export function parseConfigText(text: string): unknown {
  return load(text);
}
