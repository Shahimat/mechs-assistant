import type { Sector } from '@/automation/types';

// Пиксельная ячейка grid-сектора для изображения известного размера.
export interface CellBox {
  row: number;
  col: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

// Разбивает нормализованный (0..1) grid-сектор на пиксельные ячейки под
// изображение imgW×imgH. Ячейка неквадратная: ширина = rect.w/cols, высота =
// rect.h/rows от размеров картинки — сетка масштабируется вместе с окном, что
// и есть смысл миграции с абсолютных px. Порядок — строчный (row-major).
export function sectorCells(sector: Sector, imgW: number, imgH: number): CellBox[] {
  const cols = sector.grid?.cols ?? 1;
  const rows = sector.grid?.rows ?? 1;
  const regionX = sector.rect.x * imgW;
  const regionY = sector.rect.y * imgH;
  const cellW = (sector.rect.w * imgW) / cols;
  const cellH = (sector.rect.h * imgH) / rows;

  const cells: CellBox[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      cells.push({
        row,
        col,
        x: regionX + col * cellW,
        y: regionY + row * cellH,
        w: cellW,
        h: cellH,
      });
    }
  }
  return cells;
}
