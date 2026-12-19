// Модель конфига cop-automation. Координаты секторов — нормализованные
// (0..1) от размеров окна: разметка переживает ресайз/смену разрешения.
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface GridSpec {
  cols: number;
  rows: number;
}

export type SectorKind = 'zone' | 'grid';

export interface Sector {
  id: string;
  name: string;
  kind: SectorKind;
  rect: Rect;
  // Только для kind: 'grid' — сетка ячеек поверх прямоугольника.
  grid?: GridSpec;
}

// Джоба флоу. Дискриминируется по type. Реальное исполнение click/type/key —
// Windows (блокер: нативный примитив мыши); dry-run проигрывает все типы.
export type Job =
  | { type: 'click'; sector: string }
  | { type: 'wait'; ms: number }
  | { type: 'type'; text: string }
  | { type: 'key'; combo: string }
  | { type: 'capture'; sector: string; as: string }
  | { type: 'waitForInput'; as: string }
  | { type: 'waitForUserTrigger'; event: string }
  | { type: 'showResult'; target: string };

export interface Flow {
  id: string;
  // Имя события-триггера из шины (напр. 'inventory.page.next').
  trigger: string;
  jobs: Job[];
}

// Узел генеративного UI (BDUI). `type` резолвится реестром компонентов
// (type → React-компонент); props — произвольные атрибуты узла; children —
// вложенные узлы. Дерево материализуется в IR один раз (при первом запуске /
// расхождении контент-хеша), кэшируется и рендерится рантаймом как есть.
export interface UiNode {
  type: string;
  props?: Record<string, unknown>;
  children?: UiNode[];
}

export interface AutomationConfig {
  id: string;
  version: number;
  // id базового конфига для наследования (резолвится до валидного дерева).
  extends?: string;
  sectors: Sector[];
  flows: Flow[];
  // Дерево генеративного UI таба. Опционально: конфиг может быть чисто
  // «флоу+секторы» без собственной страницы.
  ui?: UiNode;
}
