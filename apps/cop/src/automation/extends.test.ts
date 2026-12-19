import { resolveExtends } from '@/automation/extends';
import type { AutomationConfig, Sector } from '@/automation/types';

const sector = (id: string, name = id): Sector => ({
  id,
  name,
  kind: 'zone',
  rect: { x: 0, y: 0, w: 0.1, h: 0.1 },
});

const base: AutomationConfig = {
  id: 'base',
  version: 1,
  sectors: [sector('a', 'base-a'), sector('b')],
  flows: [{ id: 'f1', trigger: 't1', jobs: [] }],
  ui: { type: 'page', children: [{ type: 'heading' }] },
};

describe('resolveExtends', () => {
  it('без extends возвращает конфиг как есть', () => {
    const cfg: AutomationConfig = { id: 'x', version: 1, sectors: [], flows: [] };
    expect(resolveExtends(cfg, new Map())).toBe(cfg);
  });

  it('мержит секторы по id: переопределение + добавление в хвост', () => {
    const derived: AutomationConfig = {
      id: 'derived',
      version: 2,
      extends: 'base',
      sectors: [sector('a', 'over-a'), sector('c')],
      flows: [],
    };
    const out = resolveExtends(derived, new Map([['base', base]]));
    expect(out.sectors.map((s) => s.id)).toEqual(['a', 'b', 'c']);
    expect(out.sectors.find((s) => s.id === 'a')?.name).toBe('over-a');
  });

  it('скаляры (id/version) берутся из производного', () => {
    const derived: AutomationConfig = {
      id: 'derived',
      version: 2,
      extends: 'base',
      sectors: [],
      flows: [],
    };
    const out = resolveExtends(derived, new Map([['base', base]]));
    expect(out.id).toBe('derived');
    expect(out.version).toBe(2);
  });

  it('ui наследуется из базового, если не задан в производном', () => {
    const derived: AutomationConfig = {
      id: 'derived',
      version: 2,
      extends: 'base',
      sectors: [],
      flows: [],
    };
    const out = resolveExtends(derived, new Map([['base', base]]));
    expect(out.ui?.type).toBe('page');
  });

  it('ui производного переопределяет базовый целиком', () => {
    const derived: AutomationConfig = {
      id: 'derived',
      version: 2,
      extends: 'base',
      sectors: [],
      flows: [],
      ui: { type: 'custom' },
    };
    const out = resolveExtends(derived, new Map([['base', base]]));
    expect(out.ui?.type).toBe('custom');
  });

  it('отсутствующий базовый конфиг → ошибка', () => {
    const derived: AutomationConfig = {
      id: 'derived',
      version: 1,
      extends: 'missing',
      sectors: [],
      flows: [],
    };
    expect(() => resolveExtends(derived, new Map())).toThrow(/не найден в реестре/);
  });

  it('цикл extends → ошибка', () => {
    const a: AutomationConfig = { id: 'a', version: 1, extends: 'b', sectors: [], flows: [] };
    const b: AutomationConfig = { id: 'b', version: 1, extends: 'a', sectors: [], flows: [] };
    const registry = new Map([
      ['a', a],
      ['b', b],
    ]);
    expect(() => resolveExtends(a, registry)).toThrow(/цикл extends/);
  });
});
