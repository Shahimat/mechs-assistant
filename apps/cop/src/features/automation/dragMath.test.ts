import { nextRect, MIN } from '@/features/automation/dragMath';
import type { Rect } from '@/automation/types';

const base: Rect = { x: 0.4, y: 0.4, w: 0.2, h: 0.2 };

describe('nextRect', () => {
  describe('move', () => {
    it('сдвигает на дельту', () => {
      const r = nextRect(base, 'move', 0.1, 0.1);
      expect(r.x).toBeCloseTo(0.5);
      expect(r.y).toBeCloseTo(0.5);
      expect(r.w).toBeCloseTo(0.2);
      expect(r.h).toBeCloseTo(0.2);
    });

    it('зажимает у правой/нижней границы (x ≤ 1-w)', () => {
      const r = nextRect(base, 'move', 1, 1);
      expect(r.x).toBeCloseTo(0.8);
      expect(r.y).toBeCloseTo(0.8);
    });

    it('зажимает у нуля', () => {
      const r = nextRect(base, 'move', -1, -1);
      expect(r.x).toBeCloseTo(0);
      expect(r.y).toBeCloseTo(0);
    });
  });

  describe('resize se (правый-нижний угол)', () => {
    it('растит ширину/высоту, оставляя origin', () => {
      const r = nextRect(base, 'se', 0.1, 0.1);
      expect(r.x).toBeCloseTo(0.4);
      expect(r.y).toBeCloseTo(0.4);
      expect(r.w).toBeCloseTo(0.3);
      expect(r.h).toBeCloseTo(0.3);
    });

    it('зажимает по правой границе (w ≤ 1-x)', () => {
      const r = nextRect(base, 'se', 1, 0);
      expect(r.w).toBeCloseTo(0.6);
    });

    it('не даёт схлопнуть меньше MIN', () => {
      const r = nextRect(base, 'se', -1, -1);
      expect(r.w).toBeCloseTo(MIN);
      expect(r.h).toBeCloseTo(MIN);
    });
  });

  describe('resize nw (левый-верхний угол)', () => {
    it('двигает origin, держа противоположную грань фиксированной', () => {
      const r = nextRect(base, 'nw', 0.1, 0.1);
      expect(r.x).toBeCloseTo(0.5);
      expect(r.y).toBeCloseTo(0.5);
      expect(r.w).toBeCloseTo(0.1);
      expect(r.h).toBeCloseTo(0.1);
    });

    it('зажимает origin так, что размер не меньше MIN', () => {
      const r = nextRect(base, 'nw', 1, 1);
      // right=0.6, origin не дальше right-MIN=0.58
      expect(r.x).toBeCloseTo(0.58);
      expect(r.w).toBeCloseTo(MIN);
      expect(r.y).toBeCloseTo(0.58);
      expect(r.h).toBeCloseTo(MIN);
    });

    it('зажимает origin у нуля', () => {
      const r = nextRect(base, 'nw', -1, -1);
      expect(r.x).toBeCloseTo(0);
      expect(r.w).toBeCloseTo(0.6);
    });
  });
});
