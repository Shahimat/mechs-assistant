import { contentHash } from '@/automation/hash';

describe('contentHash (FNV-1a 32-bit)', () => {
  it('детерминирован: одинаковый вход → одинаковый хеш', () => {
    expect(contentHash('hello')).toBe(contentHash('hello'));
  });

  it('различает разный контент', () => {
    expect(contentHash('a')).not.toBe(contentHash('b'));
  });

  it('всегда 8 hex-символов', () => {
    for (const s of ['', 'x', 'длинная строка юникода', '{"a":1}']) {
      expect(contentHash(s)).toMatch(/^[0-9a-f]{8}$/);
    }
  });

  it('чувствителен к порядку символов', () => {
    expect(contentHash('ab')).not.toBe(contentHash('ba'));
  });
});
