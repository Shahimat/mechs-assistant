import {
  weapons,
  equipment,
  ammo,
  items,
  ore,
  loot,
  components,
  skills,
  blueprints,
} from '@mechs/shared';

// Поиск по инвентарю охватывает ВСЕ каталоги, кроме mechs — в инвентарь
// попадает что угодно, кроме меха. Предметы, которые не делим, игрок
// пропускает («скип») на этапе ручного ввода.

export interface InventoryItem {
  key: string;
  catalog: string;
  name: string;
  iconPath?: string;
}

interface CatalogEntry {
  key: string;
  name?: string;
  iconPath?: string;
}

const CATALOG_SOURCES: Record<string, readonly CatalogEntry[]> = {
  weapons,
  equipment,
  ammo,
  items,
  ore,
  loot,
  components,
  skills,
  blueprints,
};

let index: InventoryItem[] | null = null;

function buildIndex(): InventoryItem[] {
  const list: InventoryItem[] = [];
  for (const [catalog, entries] of Object.entries(CATALOG_SOURCES)) {
    for (const e of entries) {
      list.push({ key: e.key, catalog, name: e.name ?? e.key, iconPath: e.iconPath });
    }
  }
  return list;
}

/** Полный плоский индекс инвентаря (ленивая сборка, дедуп на уровне bundler'а). */
export function getInventoryIndex(): InventoryItem[] {
  if (!index) index = buildIndex();
  return index;
}

/**
 * Поиск по имени (case-insensitive, подстрока). Пустой запрос → пусто.
 * Результаты отсортированы: сперва совпадения с начала имени, потом
 * остальные подстрочные, обе группы по алфавиту.
 */
export function searchInventory(query: string, limit = 20): InventoryItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const prefix: InventoryItem[] = [];
  const rest: InventoryItem[] = [];
  for (const item of getInventoryIndex()) {
    const name = item.name.toLowerCase();
    const at = name.indexOf(q);
    if (at === 0) prefix.push(item);
    else if (at > 0) rest.push(item);
  }
  const byName = (a: InventoryItem, b: InventoryItem) => a.name.localeCompare(b.name, 'ru');
  prefix.sort(byName);
  rest.sort(byName);
  return [...prefix, ...rest].slice(0, limit);
}
