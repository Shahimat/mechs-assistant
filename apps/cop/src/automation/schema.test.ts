import { validateConfig } from '@/automation/schema';

function errorsOf(raw: unknown): string[] {
  const res = validateConfig(raw);
  return res.ok ? [] : res.errors;
}

describe('validateConfig — корень', () => {
  it('принимает минимальный валидный конфиг', () => {
    const res = validateConfig({ id: 'x', version: 1, sectors: [], flows: [] });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.value.id).toBe('x');
      expect(res.value.sectors).toEqual([]);
      expect(res.value.ui).toBeUndefined();
    }
  });

  it('не-объект → ошибка корня', () => {
    expect(errorsOf(42)).toEqual(['корень: ожидался объект конфига']);
  });

  it('требует id, version и массивы sectors/flows', () => {
    const errs = errorsOf({ version: '1' });
    expect(errs.some((e) => e.startsWith('id'))).toBe(true);
    expect(errs.some((e) => e.startsWith('version'))).toBe(true);
    expect(errs.some((e) => e.startsWith('sectors'))).toBe(true);
    expect(errs.some((e) => e.startsWith('flows'))).toBe(true);
  });

  it('extends — непустая строка, если задан', () => {
    expect(errorsOf({ id: 'x', version: 1, sectors: [], flows: [], extends: '' })).toContain(
      'extends: непустая строка (id базового конфига)'
    );
  });
});

describe('validateConfig — секторы', () => {
  const wrap = (sector: unknown) => ({ id: 'x', version: 1, sectors: [sector], flows: [] });

  it('rect вне диапазона 0..1', () => {
    const errs = errorsOf(
      wrap({ id: 's', name: 'S', kind: 'zone', rect: { x: 2, y: 0, w: 0.1, h: 0.1 } })
    );
    expect(errs.some((e) => e.includes('вне диапазона 0..1'))).toBe(true);
  });

  it('kind вне zone|grid', () => {
    const errs = errorsOf(
      wrap({ id: 's', name: 'S', kind: 'blob', rect: { x: 0, y: 0, w: 0.1, h: 0.1 } })
    );
    expect(errs.some((e) => e.includes("'zone' | 'grid'"))).toBe(true);
  });

  it('grid обязателен для kind:grid', () => {
    const errs = errorsOf(
      wrap({ id: 's', name: 'S', kind: 'grid', rect: { x: 0, y: 0, w: 0.1, h: 0.1 } })
    );
    expect(errs.some((e) => e.includes("для kind:'grid' обязателен"))).toBe(true);
  });

  it('grid недопустим для kind:zone', () => {
    const errs = errorsOf(
      wrap({
        id: 's',
        name: 'S',
        kind: 'zone',
        rect: { x: 0, y: 0, w: 0.1, h: 0.1 },
        grid: { cols: 2, rows: 2 },
      })
    );
    expect(errs.some((e) => e.includes("только для kind:'grid'"))).toBe(true);
  });

  it('валидный grid-сектор проходит', () => {
    const res = validateConfig(
      wrap({
        id: 's',
        name: 'S',
        kind: 'grid',
        rect: { x: 0, y: 0, w: 0.5, h: 0.5 },
        grid: { cols: 3, rows: 5 },
      })
    );
    expect(res.ok).toBe(true);
  });
});

describe('validateConfig — джобы', () => {
  const wrap = (job: unknown) => ({
    id: 'x',
    version: 1,
    sectors: [],
    flows: [{ id: 'f', trigger: 't', jobs: [job] }],
  });

  it.each([
    { type: 'click', sector: 'a' },
    { type: 'wait', ms: 100 },
    { type: 'type', text: 'hi' },
    { type: 'key', combo: 'Ctrl+C' },
    { type: 'capture', sector: 'a', as: 'shot' },
    { type: 'waitForInput', as: 'x' },
    { type: 'waitForUserTrigger', event: 'go' },
    { type: 'showResult', target: 'shot' },
  ])('принимает джобу %o', (job) => {
    expect(validateConfig(wrap(job)).ok).toBe(true);
  });

  it('неизвестный тип джобы', () => {
    expect(errorsOf(wrap({ type: 'boom' })).some((e) => e.includes('неизвестный тип джобы'))).toBe(
      true
    );
  });

  it('wait.ms должен быть числом ≥ 0', () => {
    expect(errorsOf(wrap({ type: 'wait', ms: -5 })).some((e) => e.includes('ms: число ≥ 0'))).toBe(
      true
    );
  });
});

describe('validateConfig — ui-дерево', () => {
  const wrap = (ui: unknown) => ({ id: 'x', version: 1, sectors: [], flows: [], ui });

  it('валидное вложенное дерево проходит и сохраняется', () => {
    const res = validateConfig(
      wrap({
        type: 'page',
        children: [{ type: 'heading', props: { text: 'T' } }],
      })
    );
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.value.ui?.type).toBe('page');
      expect(res.value.ui?.children?.[0].type).toBe('heading');
    }
  });

  it('узел без type', () => {
    expect(errorsOf(wrap({ props: {} })).some((e) => e.includes('ui.type'))).toBe(true);
  });

  it('children не массив', () => {
    expect(
      errorsOf(wrap({ type: 'page', children: 'nope' })).some((e) => e.includes('children'))
    ).toBe(true);
  });

  it('props не объект', () => {
    expect(errorsOf(wrap({ type: 'page', props: 5 })).some((e) => e.includes('props'))).toBe(true);
  });
});

describe('validateConfig — ветки ошибок формы', () => {
  it('сектор не объект', () => {
    const errs = errorsOf({ id: 'x', version: 1, sectors: ['nope'], flows: [] });
    expect(errs.some((e) => e.includes('ожидался объект сектора'))).toBe(true);
  });

  it('rect не объект', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [{ id: 's', name: 'S', kind: 'zone', rect: 'nope' }],
      flows: [],
    });
    expect(errs.some((e) => e.includes('ожидался объект {x,y,w,h}'))).toBe(true);
  });

  it('координата rect не число', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [{ id: 's', name: 'S', kind: 'zone', rect: { x: 'a', y: 0, w: 0.1, h: 0.1 } }],
      flows: [],
    });
    expect(errs.some((e) => e.includes('ожидалось число'))).toBe(true);
  });

  it('джоба не объект', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [],
      flows: [{ id: 'f', trigger: 't', jobs: [5] }],
    });
    expect(errs.some((e) => e.includes('ожидался объект джобы'))).toBe(true);
  });

  it('строковое поле джобы пустое', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [],
      flows: [{ id: 'f', trigger: 't', jobs: [{ type: 'click', sector: '' }] }],
    });
    expect(errs.some((e) => e.includes('непустая строка'))).toBe(true);
  });

  it('type.text не строка', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [],
      flows: [{ id: 'f', trigger: 't', jobs: [{ type: 'type', text: 5 }] }],
    });
    expect(errs.some((e) => e.includes('text: строка'))).toBe(true);
  });

  it('флоу не объект', () => {
    const errs = errorsOf({ id: 'x', version: 1, sectors: [], flows: [5] });
    expect(errs.some((e) => e.includes('ожидался объект флоу'))).toBe(true);
  });

  it('флоу с пустым trigger и не-массивом jobs', () => {
    const errs = errorsOf({
      id: 'x',
      version: 1,
      sectors: [],
      flows: [{ id: 'f', trigger: '', jobs: 'nope' }],
    });
    expect(errs.some((e) => e.includes('trigger: непустая строка'))).toBe(true);
    expect(errs.some((e) => e.includes('jobs: массив джоб'))).toBe(true);
  });
});
