import { createStore, type KeyValueStore } from '@/utils/store';
import { contentHash } from '@/automation/hash';
import { parseConfigText } from '@/automation/parse';
import { resolveExtends } from '@/automation/extends';
import { validateConfig } from '@/automation/schema';
import type { AutomationConfig } from '@/automation/types';
import raidInventoryYaml from '@/automation/defaults/raid-inventory.yaml';

// Дефолтные конфиги выделены в репозитории: тот же файл — бандл-фолбэк и
// источник для raw.githubusercontent.com (см. RAW_BASE). Пользовательские
// правки кладутся поверх в кэш (createStore).
const RAW_BASE =
  'https://raw.githubusercontent.com/Shahimat/mechs-assistant/develop/apps/cop/src/automation/defaults/';

const BUNDLED: Record<string, string> = {
  'raid-inventory': raidInventoryYaml,
};

export type ConfigSource = 'user' | 'remote' | 'cache' | 'bundle';

export interface LoadResult {
  config: AutomationConfig | null;
  hash: string;
  source: ConfigSource;
  // Непустой список = мягкие ошибки валидации/парсинга (в лог событий);
  // при этом config может быть заполнен фолбэком на бандл-дефолт.
  errors: string[];
}

function cacheKey(id: string): string {
  return `automation:config:${id}`;
}

// Пользовательская правка конфига (из редактора). Отдельный ключ — высший
// приоритет, поверх дефолтов; кэш remote его не затирает.
function userKey(id: string): string {
  return `automation:user:${id}`;
}

async function fetchRemote(id: string): Promise<string | null> {
  try {
    const res = await fetch(`${RAW_BASE}${id}.yaml`, { cache: 'no-cache' });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

// Реестр для резолва extends собирается из бандл-дефолтов: базовые конфиги
// доступны офлайн. Наследование от удалённых баз в первом срезе не поддержано.
function bundledRegistry(): Map<string, AutomationConfig> {
  const registry = new Map<string, AutomationConfig>();
  for (const [id, text] of Object.entries(BUNDLED)) {
    try {
      const validated = validateConfig(parseConfigText(text));
      if (validated.ok) registry.set(id, validated.value);
    } catch {
      // Бандл-дефолт битый — пропускаем, ошибку поймает основной путь.
    }
  }
  return registry;
}

function materialize(text: string, source: ConfigSource, priorErrors: string[]): LoadResult {
  const hash = contentHash(text);
  let raw: unknown;
  try {
    raw = parseConfigText(text);
  } catch (e) {
    return {
      config: null,
      hash,
      source,
      errors: [...priorErrors, `YAML не распарсился: ${String(e)}`],
    };
  }
  const validated = validateConfig(raw);
  if (!validated.ok) {
    return { config: null, hash, source, errors: [...priorErrors, ...validated.errors] };
  }
  try {
    const config = resolveExtends(validated.value, bundledRegistry());
    return { config, hash, source, errors: priorErrors };
  } catch (e) {
    return { config: validated.value, hash, source, errors: [...priorErrors, String(e)] };
  }
}

// Загружает конфиг автоматизации: пользовательская правка → удалённый источник
// → кэш → бандл-дефолт. Любой сбой (офлайн, битый YAML, провал валидации)
// мягко деградирует к следующему источнику; приложение не падает, ошибки
// возвращаются наружу.
export async function loadAutomationConfig(id = 'raid-inventory'): Promise<LoadResult> {
  const store = createStore();

  const userText = await store.get<string>(userKey(id));
  if (userText != null) {
    const result = materialize(userText, 'user', []);
    if (result.config) return result;
    // Битую пользовательскую правку не молчим: копим ошибки и падаем на дефолты.
    return resolveDefaults(id, store, result.errors);
  }
  return resolveDefaults(id, store, []);
}

async function resolveDefaults(
  id: string,
  store: KeyValueStore,
  priorErrors: string[]
): Promise<LoadResult> {
  const remote = await fetchRemote(id);
  if (remote != null) {
    await store.set(cacheKey(id), remote);
    await store.save();
    const result = materialize(remote, 'remote', priorErrors);
    if (result.config) return result;
    // Удалённый конфиг битый — откатываемся к бандлу, копим ошибки.
    return materialize(BUNDLED[id] ?? '', 'bundle', result.errors);
  }

  const cached = await store.get<string>(cacheKey(id));
  if (cached != null) {
    const result = materialize(cached, 'cache', priorErrors);
    if (result.config) return result;
    return materialize(BUNDLED[id] ?? '', 'bundle', result.errors);
  }

  const bundled = BUNDLED[id];
  if (bundled == null) {
    return {
      config: null,
      hash: '',
      source: 'bundle',
      errors: [...priorErrors, `конфиг '${id}' не найден ни удалённо, ни в кэше, ни в бандле`],
    };
  }
  return materialize(bundled, 'bundle', priorErrors);
}

// Эффективный сырой YAML-текст для редактора: пользовательская правка →
// кэш → бандл. Без обращения к сети — редактор офлайн-устойчив.
export async function loadConfigText(id = 'raid-inventory'): Promise<string> {
  const store = createStore();
  const userText = await store.get<string>(userKey(id));
  if (userText != null) return userText;
  const cached = await store.get<string>(cacheKey(id));
  if (cached != null) return cached;
  return BUNDLED[id] ?? '';
}

// Сохраняет пользовательскую правку (высший приоритет при загрузке).
export async function saveUserConfig(id: string, text: string): Promise<void> {
  const store = createStore();
  await store.set(userKey(id), text);
  await store.save();
}

// Сбрасывает пользовательскую правку — конфиг снова берётся из дефолтов.
export async function clearUserConfig(id: string): Promise<void> {
  const store = createStore();
  await store.set(userKey(id), undefined);
  await store.save();
}
