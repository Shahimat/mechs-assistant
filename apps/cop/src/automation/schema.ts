import type { AutomationConfig, Flow, Job, Rect, Sector, UiNode } from '@/automation/types';

// Рантайм-валидация пользовательского YAML (граница системы). Не бросает —
// возвращает либо типизированное значение, либо список ошибок с путями,
// которые вызывающий кладёт в лог и уходит в фолбэк на бандл-дефолт.
export type ValidateResult =
  { ok: true; value: AutomationConfig } | { ok: false; errors: string[] };

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function validateRect(v: unknown, path: string, errors: string[]): Rect | null {
  if (!isObject(v)) {
    errors.push(`${path}: ожидался объект {x,y,w,h}`);
    return null;
  }
  const out: Record<string, number> = {};
  for (const key of ['x', 'y', 'w', 'h'] as const) {
    const n = v[key];
    if (typeof n !== 'number' || Number.isNaN(n)) {
      errors.push(`${path}.${key}: ожидалось число`);
      return null;
    }
    if (n < 0 || n > 1) {
      errors.push(`${path}.${key}: координата вне диапазона 0..1 (${n})`);
      return null;
    }
    out[key] = n;
  }
  return out as unknown as Rect;
}

function validateSector(v: unknown, path: string, errors: string[]): Sector | null {
  if (!isObject(v)) {
    errors.push(`${path}: ожидался объект сектора`);
    return null;
  }
  const before = errors.length;
  const id = v.id;
  const name = v.name;
  const kind = v.kind;
  if (typeof id !== 'string' || id === '') errors.push(`${path}.id: непустая строка`);
  if (typeof name !== 'string') errors.push(`${path}.name: строка`);
  if (kind !== 'zone' && kind !== 'grid') errors.push(`${path}.kind: 'zone' | 'grid'`);
  const rect = validateRect(v.rect, `${path}.rect`, errors);
  let grid: Sector['grid'];
  if (kind === 'grid') {
    if (!isObject(v.grid)) {
      errors.push(`${path}.grid: для kind:'grid' обязателен {cols,rows}`);
    } else {
      const cols = v.grid.cols;
      const rows = v.grid.rows;
      if (typeof cols !== 'number' || cols < 1) errors.push(`${path}.grid.cols: число ≥ 1`);
      if (typeof rows !== 'number' || rows < 1) errors.push(`${path}.grid.rows: число ≥ 1`);
      if (typeof cols === 'number' && typeof rows === 'number') grid = { cols, rows };
    }
  } else if (v.grid !== undefined) {
    errors.push(`${path}.grid: допустимо только для kind:'grid'`);
  }
  if (errors.length !== before || rect === null) return null;
  return { id: id as string, name: name as string, kind: kind as Sector['kind'], rect, grid };
}

function validateJob(v: unknown, path: string, errors: string[]): Job | null {
  if (!isObject(v)) {
    errors.push(`${path}: ожидался объект джобы`);
    return null;
  }
  const type = v.type;
  const str = (key: string): string | null => {
    const s = v[key];
    if (typeof s !== 'string' || s === '') {
      errors.push(`${path}.${key}: непустая строка`);
      return null;
    }
    return s;
  };
  switch (type) {
    case 'click': {
      const sector = str('sector');
      return sector ? { type, sector } : null;
    }
    case 'wait': {
      const ms = v.ms;
      if (typeof ms !== 'number' || ms < 0) {
        errors.push(`${path}.ms: число ≥ 0`);
        return null;
      }
      return { type, ms };
    }
    case 'type': {
      const text = v.text;
      if (typeof text !== 'string') {
        errors.push(`${path}.text: строка`);
        return null;
      }
      return { type, text };
    }
    case 'key': {
      const combo = str('combo');
      return combo ? { type, combo } : null;
    }
    case 'capture': {
      const sector = str('sector');
      const as = str('as');
      return sector && as ? { type, sector, as } : null;
    }
    case 'waitForInput': {
      const as = str('as');
      return as ? { type, as } : null;
    }
    case 'waitForUserTrigger': {
      const event = str('event');
      return event ? { type, event } : null;
    }
    case 'showResult': {
      const target = str('target');
      return target ? { type, target } : null;
    }
    default:
      errors.push(`${path}.type: неизвестный тип джобы '${String(type)}'`);
      return null;
  }
}

function validateFlow(v: unknown, path: string, errors: string[]): Flow | null {
  if (!isObject(v)) {
    errors.push(`${path}: ожидался объект флоу`);
    return null;
  }
  const before = errors.length;
  const id = v.id;
  const trigger = v.trigger;
  if (typeof id !== 'string' || id === '') errors.push(`${path}.id: непустая строка`);
  if (typeof trigger !== 'string' || trigger === '')
    errors.push(`${path}.trigger: непустая строка`);
  const jobs: Job[] = [];
  if (!Array.isArray(v.jobs)) {
    errors.push(`${path}.jobs: массив джоб`);
  } else {
    v.jobs.forEach((j, i) => {
      const job = validateJob(j, `${path}.jobs[${i}]`, errors);
      if (job) jobs.push(job);
    });
  }
  if (errors.length !== before) return null;
  return { id: id as string, trigger: trigger as string, jobs };
}

function validateUiNode(v: unknown, path: string, errors: string[]): UiNode | null {
  if (!isObject(v)) {
    errors.push(`${path}: ожидался узел UI {type, props?, children?}`);
    return null;
  }
  const type = v.type;
  if (typeof type !== 'string' || type === '') {
    errors.push(`${path}.type: непустая строка`);
    return null;
  }
  const before = errors.length;
  let props: Record<string, unknown> | undefined;
  if (v.props !== undefined) {
    if (!isObject(v.props)) errors.push(`${path}.props: объект произвольных атрибутов`);
    else props = v.props;
  }
  const children: UiNode[] = [];
  if (v.children !== undefined) {
    if (!Array.isArray(v.children)) {
      errors.push(`${path}.children: массив узлов`);
    } else {
      v.children.forEach((c, i) => {
        const node = validateUiNode(c, `${path}.children[${i}]`, errors);
        if (node) children.push(node);
      });
    }
  }
  if (errors.length !== before) return null;
  return { type, props, children: children.length > 0 ? children : undefined };
}

export function validateConfig(raw: unknown): ValidateResult {
  const errors: string[] = [];
  if (!isObject(raw)) {
    return { ok: false, errors: ['корень: ожидался объект конфига'] };
  }
  const id = raw.id;
  const version = raw.version;
  const ext = raw.extends;
  if (typeof id !== 'string' || id === '') errors.push('id: непустая строка');
  if (typeof version !== 'number') errors.push('version: число');
  if (ext !== undefined && (typeof ext !== 'string' || ext === '')) {
    errors.push('extends: непустая строка (id базового конфига)');
  }

  const sectors: Sector[] = [];
  if (!Array.isArray(raw.sectors)) {
    errors.push('sectors: массив секторов');
  } else {
    raw.sectors.forEach((s, i) => {
      const sector = validateSector(s, `sectors[${i}]`, errors);
      if (sector) sectors.push(sector);
    });
  }

  const flows: Flow[] = [];
  if (!Array.isArray(raw.flows)) {
    errors.push('flows: массив флоу');
  } else {
    raw.flows.forEach((f, i) => {
      const flow = validateFlow(f, `flows[${i}]`, errors);
      if (flow) flows.push(flow);
    });
  }

  let ui: UiNode | undefined;
  if (raw.ui !== undefined) {
    const node = validateUiNode(raw.ui, 'ui', errors);
    if (node) ui = node;
  }

  if (errors.length > 0) return { ok: false, errors };
  return {
    ok: true,
    value: {
      id: id as string,
      version: version as number,
      extends: ext as string | undefined,
      sectors,
      flows,
      ui,
    },
  };
}
