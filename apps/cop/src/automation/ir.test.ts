import { materializeUI, loadMaterializedUI, boundSectorKey } from '@/automation/ir';
import type { AutomationConfig, Sector } from '@/automation/types';

const gridSector: Sector = {
  id: 'inventory-grid',
  name: 'Витрина',
  kind: 'grid',
  rect: { x: 0.1, y: 0.1, w: 0.5, h: 0.5 },
  grid: { cols: 3, rows: 5 },
};

describe('materializeUI', () => {
  it('нет ui → null', () => {
    const cfg: AutomationConfig = { id: 'x', version: 1, sectors: [gridSector], flows: [] };
    expect(materializeUI(cfg)).toBeNull();
  });

  it('привязывает сектор к узлу с props.sector', () => {
    const cfg: AutomationConfig = {
      id: 'x',
      version: 1,
      sectors: [gridSector],
      flows: [],
      ui: { type: 'sector-preview', props: { sector: 'inventory-grid' } },
    };
    const ui = materializeUI(cfg);
    expect(ui?.props?.[boundSectorKey]).toEqual(gridSector);
  });

  it('не привязывает несуществующий сектор', () => {
    const cfg: AutomationConfig = {
      id: 'x',
      version: 1,
      sectors: [gridSector],
      flows: [],
      ui: { type: 'sector-preview', props: { sector: 'nope' } },
    };
    const ui = materializeUI(cfg);
    expect(ui?.props?.[boundSectorKey]).toBeUndefined();
  });

  it('рекурсивно обходит children', () => {
    const cfg: AutomationConfig = {
      id: 'x',
      version: 1,
      sectors: [gridSector],
      flows: [],
      ui: {
        type: 'page',
        children: [{ type: 'sector-preview', props: { sector: 'inventory-grid' } }],
      },
    };
    const ui = materializeUI(cfg);
    expect(ui?.children?.[0].props?.[boundSectorKey]).toEqual(gridSector);
  });
});

describe('loadMaterializedUI (кэш по контент-хешу)', () => {
  beforeEach(() => {
    localStorage.clear();
    // Удалённый источник недоступен → загрузчик уходит на бандл-дефолт.
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('первый вызов материализует, второй — берёт IR из кэша', async () => {
    const first = await loadMaterializedUI('raid-inventory');
    expect(first.fromCache).toBe(false);
    expect(first.source).toBe('bundle');
    expect(first.ui).not.toBeNull();

    const second = await loadMaterializedUI('raid-inventory');
    expect(second.fromCache).toBe(true);
    expect(second.hash).toBe(first.hash);
    expect(second.ui).toEqual(first.ui);
  });
});
