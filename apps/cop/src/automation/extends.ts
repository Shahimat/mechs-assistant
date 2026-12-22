import type { AutomationConfig, Flow, Sector } from '@/automation/types';

// Резолв наследования: config.extends указывает на базовый конфиг из реестра.
// Секторы и флоу мержатся по id (производный переопределяет одноимённый,
// новые — добавляются в хвост), скаляры берутся из производного. Цепочка
// extends разворачивается рекурсивно, цикл — ошибка.
function mergeById<T extends { id: string }>(base: T[], derived: T[]): T[] {
  const order: string[] = [];
  const byId = new Map<string, T>();
  for (const item of base) {
    if (!byId.has(item.id)) order.push(item.id);
    byId.set(item.id, item);
  }
  for (const item of derived) {
    if (!byId.has(item.id)) order.push(item.id);
    byId.set(item.id, item);
  }
  return order.map((id) => byId.get(id)!);
}

export function resolveExtends(
  config: AutomationConfig,
  registry: Map<string, AutomationConfig>,
  seen: string[] = []
): AutomationConfig {
  if (config.extends === undefined) return config;
  if (seen.includes(config.id)) {
    throw new Error(`цикл extends: ${[...seen, config.id].join(' → ')}`);
  }
  const base = registry.get(config.extends);
  if (!base) {
    throw new Error(`extends: базовый конфиг '${config.extends}' не найден в реестре`);
  }
  const resolvedBase = resolveExtends(base, registry, [...seen, config.id]);
  const sectors: Sector[] = mergeById(resolvedBase.sectors, config.sectors);
  const flows: Flow[] = mergeById(resolvedBase.flows, config.flows);
  return {
    id: config.id,
    version: config.version,
    sectors,
    flows,
    // ui — скаляр-дерево: производный переопределяет базовый целиком.
    ui: config.ui ?? resolvedBase.ui,
  };
}
