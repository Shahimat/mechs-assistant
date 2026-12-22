import type { Rect } from '@/automation/types';

export type DragMode = 'move' | 'nw' | 'ne' | 'sw' | 'se';

// Минимальный размер сектора в долях (не даём схлопнуть в точку).
export const MIN = 0.02;

// Чистый пересчёт нормализованного (0..1) прямоугольника при драге. move —
// сдвиг с зажимом внутри бокса; угловые режимы двигают две грани, держа
// противоположные фиксированными, с зажимом по MIN и границам 0..1.
export function nextRect(rect: Rect, mode: DragMode, dx: number, dy: number): Rect {
  let { x, y, w, h } = rect;
  if (mode === 'move') {
    x = Math.max(0, Math.min(x + dx, 1 - w));
    y = Math.max(0, Math.min(y + dy, 1 - h));
    return { x, y, w, h };
  }
  const right = x + w;
  const bottom = y + h;
  if (mode === 'nw' || mode === 'sw') {
    const nx = Math.max(0, Math.min(x + dx, right - MIN));
    w = right - nx;
    x = nx;
  }
  if (mode === 'ne' || mode === 'se') w = Math.max(MIN, Math.min(w + dx, 1 - x));
  if (mode === 'nw' || mode === 'ne') {
    const ny = Math.max(0, Math.min(y + dy, bottom - MIN));
    h = bottom - ny;
    y = ny;
  }
  if (mode === 'sw' || mode === 'se') h = Math.max(MIN, Math.min(h + dy, 1 - y));
  return { x, y, w, h };
}
