import { isTauri } from '@tauri-apps/api/core';
import { LazyStore } from '@tauri-apps/plugin-store';

// Абстракция key-value персиста. В Tauri — настоящий tauri-store
// (settings.json). В обычном браузере (npm run dev на macOS для быстрой
// проверки UI-фич без Tauri-рантайма) — фолбэк на localStorage. Так
// платформенно-независимые фичи (напр. калькулятор рейда) гоняются в
// браузере без моков: данные каталогов и так в бандле из @mechs/shared.
export interface KeyValueStore {
  get<T>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  save(): Promise<void>;
}

function tauriStore(file: string): KeyValueStore {
  const s = new LazyStore(file);
  return {
    get: <T>(key: string) => s.get<T>(key),
    set: (key: string, value: unknown) => s.set(key, value),
    save: () => s.save(),
  };
}

function browserStore(file: string): KeyValueStore {
  const prefix = `cop:${file}:`;
  return {
    get<T>(key: string) {
      const raw = localStorage.getItem(prefix + key);
      return Promise.resolve(raw == null ? undefined : (JSON.parse(raw) as T));
    },
    set(key: string, value: unknown) {
      // undefined = снять ключ. JSON.stringify(undefined) даёт не строку, а
      // undefined, и localStorage сохранил бы литерал "undefined" — при чтении
      // JSON.parse на нём падает. Явно удаляем, чтобы get вернул undefined.
      if (value === undefined) localStorage.removeItem(prefix + key);
      else localStorage.setItem(prefix + key, JSON.stringify(value));
      return Promise.resolve();
    },
    save() {
      return Promise.resolve();
    },
  };
}

export function createStore(file = 'settings.json'): KeyValueStore {
  return isTauri() ? tauriStore(file) : browserStore(file);
}
