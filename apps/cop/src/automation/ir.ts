import { createStore } from '@/utils/store';
import { loadAutomationConfig, type ConfigSource } from '@/automation/loader';
import type { AutomationConfig, Sector, UiNode } from '@/automation/types';

// Материализация IR генеративного UI. «Генерация» — это разрешение дерева
// узлов и привязка секторов (bind); делается один раз при первом запуске или
// при расхождении контент-хеша, результат кэшируется. Рантайм рендерит
// готовый IR как есть (см. BduiRenderer). Кодогенерации TSX нет — IR это
// сериализуемое дерево UiNode.

export interface MaterializedResult {
  ui: UiNode | null;
  hash: string;
  source: ConfigSource;
  errors: string[];
  // true = IR взят из кэша (хеш совпал), материализация не запускалась.
  fromCache: boolean;
}

// Реестр компонентов, чьи props обогащаются привязкой сектора: узлу с
// props.sector в IR подкладывается разрешённый объект сектора под boundSectorKey.
export const boundSectorKey = '__sector';

function bindNode(node: UiNode, sectors: Map<string, Sector>): UiNode {
  const props: Record<string, unknown> = { ...(node.props ?? {}) };
  if (typeof props.sector === 'string') {
    const sector = sectors.get(props.sector);
    if (sector) props[boundSectorKey] = sector;
  }
  return {
    type: node.type,
    props,
    children: node.children?.map((c) => bindNode(c, sectors)),
  };
}

export function materializeUI(config: AutomationConfig): UiNode | null {
  if (!config.ui) return null;
  const sectors = new Map(config.sectors.map((s) => [s.id, s]));
  return bindNode(config.ui, sectors);
}

function irKey(id: string): string {
  return `automation:ir:${id}`;
}

// Загружает материализованный IR: конфиг (remote→cache→bundle) → сверка
// хеша с кэшем IR. Совпал — возвращаем кэш без повторной материализации;
// разошёлся — материализуем заново и перезаписываем кэш.
export async function loadMaterializedUI(id = 'raid-inventory'): Promise<MaterializedResult> {
  const loaded = await loadAutomationConfig(id);
  const store = createStore();
  const key = irKey(id);

  const cached = await store.get<{ hash: string; ui: UiNode | null }>(key);
  if (cached && cached.hash === loaded.hash) {
    return {
      ui: cached.ui,
      hash: loaded.hash,
      source: loaded.source,
      errors: loaded.errors,
      fromCache: true,
    };
  }

  const ui = loaded.config ? materializeUI(loaded.config) : null;
  await store.set(key, { hash: loaded.hash, ui });
  await store.save();
  return { ui, hash: loaded.hash, source: loaded.source, errors: loaded.errors, fromCache: false };
}
