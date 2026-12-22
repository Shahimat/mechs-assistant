import { sectorCells } from '@/pipeline/gridCells';
import type { Sector } from '@/automation/types';

function gridSector(over: Partial<Sector> = {}): Sector {
  return {
    id: 'inv',
    name: 'Инвентарь',
    kind: 'grid',
    rect: { x: 0.5, y: 0.25, w: 0.4, h: 0.4 },
    grid: { cols: 2, rows: 2 },
    ...over,
  };
}

describe('sectorCells', () => {
  it('разбивает нормализованный сектор на пиксельные ячейки под размер картинки', () => {
    const cells = sectorCells(gridSector(), 1000, 800);
    // region: x=500, y=200, w=400, h=320; cell 200×160.
    expect(cells).toEqual([
      { row: 0, col: 0, x: 500, y: 200, w: 200, h: 160 },
      { row: 0, col: 1, x: 700, y: 200, w: 200, h: 160 },
      { row: 1, col: 0, x: 500, y: 360, w: 200, h: 160 },
      { row: 1, col: 1, x: 700, y: 360, w: 200, h: 160 },
    ]);
  });

  it('порядок ячеек строчный (row-major)', () => {
    const cells = sectorCells(gridSector({ grid: { cols: 3, rows: 2 } }), 300, 200);
    expect(cells.map((c) => [c.row, c.col])).toEqual([
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [1, 2],
    ]);
  });

  it('ячейка неквадратная: масштабируется вместе с размером картинки', () => {
    const sector = gridSector({ rect: { x: 0, y: 0, w: 1, h: 1 }, grid: { cols: 2, rows: 4 } });
    const cells = sectorCells(sector, 400, 800);
    // cell 200×200 при этих пропорциях — совпало случайно; проверяем формулу.
    expect(cells[0]).toEqual({ row: 0, col: 0, x: 0, y: 0, w: 200, h: 200 });
    const wide = sectorCells(sector, 400, 400);
    expect(wide[0]).toEqual({ row: 0, col: 0, x: 0, y: 0, w: 200, h: 100 });
  });

  it('без grid трактует сектор как 1×1', () => {
    const sector = gridSector({
      kind: 'zone',
      grid: undefined,
      rect: { x: 0.1, y: 0.2, w: 0.5, h: 0.5 },
    });
    const cells = sectorCells(sector, 200, 100);
    expect(cells).toEqual([{ row: 0, col: 0, x: 20, y: 20, w: 100, h: 50 }]);
  });
});
