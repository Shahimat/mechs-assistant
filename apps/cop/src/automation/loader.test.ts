import {
  loadAutomationConfig,
  loadConfigText,
  saveUserConfig,
  clearUserConfig,
} from '@/automation/loader';

function mockFetchText(text: string) {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    text: async () => text,
  }) as unknown as typeof fetch;
}

const VALID_REMOTE = `
id: from-remote
version: 1
sectors: []
flows: []
`;

const INVALID_REMOTE = `
id: 123
version: not-a-number
sectors: []
flows: []
`;

describe('loadAutomationConfig — цепочка источников', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('удалённый валидный конфиг → source remote', async () => {
    mockFetchText(VALID_REMOTE);
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('remote');
    expect(res.config?.id).toBe('from-remote');
    expect(res.errors).toEqual([]);
  });

  it('удалённый битый конфиг → мягкий откат на бандл с ошибками', async () => {
    mockFetchText(INVALID_REMOTE);
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it('офлайн без кэша → бандл-дефолт', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
  });

  it('офлайн, но есть кэш от прошлого remote → source cache', async () => {
    mockFetchText(VALID_REMOTE);
    await loadAutomationConfig('raid-inventory'); // положит remote в кэш
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('cache');
    expect(res.config?.id).toBe('from-remote');
  });

  it('неизвестный id офлайн → config null с ошибкой', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    const res = await loadAutomationConfig('does-not-exist');
    expect(res.config).toBeNull();
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it('удалённый нераспарсиваемый YAML → откат на бандл с ошибкой парсинга', async () => {
    mockFetchText('id: [unclosed\nversion: 1\n');
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
    expect(res.errors.some((e) => e.includes('YAML не распарсился'))).toBe(true);
  });

  it('удалённый конфиг с extends на несуществующую базу → мягкая ошибка, config остаётся', async () => {
    mockFetchText(`
id: derived
version: 1
extends: no-such-base
sectors: []
flows: []
`);
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('remote');
    expect(res.config?.id).toBe('derived');
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it('офлайн с битым кэшем → откат на бандл с ошибками валидации', async () => {
    mockFetchText(INVALID_REMOTE); // кладёт битый конфиг в кэш
    await loadAutomationConfig('raid-inventory');
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
    expect(res.errors.length).toBeGreaterThan(0);
  });
});

const VALID_USER = `
id: from-user
version: 1
sectors: []
flows: []
`;

describe('пользовательский слой конфига', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('валидная правка юзера → source user, сеть не трогаем', async () => {
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as unknown as typeof fetch;
    await saveUserConfig('raid-inventory', VALID_USER);
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('user');
    expect(res.config?.id).toBe('from-user');
    expect(res.errors).toEqual([]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('битая правка юзера → мягкий откат на дефолты с ошибками', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    await saveUserConfig('raid-inventory', INVALID_REMOTE);
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
    expect(res.errors.length).toBeGreaterThan(0);
  });

  it('clearUserConfig убирает правку — конфиг снова из дефолтов', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
    await saveUserConfig('raid-inventory', VALID_USER);
    await clearUserConfig('raid-inventory');
    const res = await loadAutomationConfig('raid-inventory');
    expect(res.source).toBe('bundle');
    expect(res.config?.id).toBe('raid-inventory');
  });

  it('loadConfigText: правка юзера → кэш → бандл', async () => {
    // Без правки и кэша — бандл-дефолт.
    const bundled = await loadConfigText('raid-inventory');
    expect(bundled).toContain('id: raid-inventory');

    // Кэш перекрывает бандл.
    mockFetchText(VALID_REMOTE);
    await loadAutomationConfig('raid-inventory');
    const cached = await loadConfigText('raid-inventory');
    expect(cached).toContain('id: from-remote');

    // Правка юзера — высший приоритет.
    await saveUserConfig('raid-inventory', VALID_USER);
    const user = await loadConfigText('raid-inventory');
    expect(user).toContain('id: from-user');
  });
});
