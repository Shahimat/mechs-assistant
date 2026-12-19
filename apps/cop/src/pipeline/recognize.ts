import { invoke } from '@tauri-apps/api/core';
import type { CapturedWindow, Recognized } from '@/types';
import type { Sector } from '@/automation/types';
import { sectorCells } from './gridCells';
import { computePHash, matchNearest, unresolved } from './phash';
import { recognizeCount } from './ocr';

export interface InventoryCorner {
  x: number;
  y: number;
  template_width: number;
  template_height: number;
  score: number;
}

// Инвентарь в игре — 3 колонки × 4 строки (плюс пагинация «1/N» на нижней
// границе). Координаты нормализованы (0..1) от размеров окна — сетка переживает
// ресайз. Значения rect — плейсхолдер; каждый калибрует под своё разрешение
// визуальным маркером (SectorEditor поверх снятого окна).
export const DEFAULT_INVENTORY_SECTOR: Sector = {
  id: 'inventory-grid',
  name: 'Витрина инвентаря',
  kind: 'grid',
  rect: { x: 0.4, y: 0.3, w: 0.2, h: 0.35 },
  grid: { cols: 3, rows: 4 },
};

async function decodeCapturedToCanvas(captured: CapturedWindow): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('2D context недоступен'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      resolve(canvas);
    };
    img.onerror = () => reject(new Error('Не удалось декодировать PNG скрина'));
    img.src = `data:image/png;base64,${captured.png_base64}`;
  });
}

function cropToCanvas(
  source: HTMLCanvasElement,
  x: number,
  y: number,
  w: number,
  h: number
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D context недоступен');
  ctx.drawImage(source, x, y, w, h, 0, 0, w, h);
  return canvas;
}

/**
 * Каталоги, которые могут встречаться в инвентаре игры. Ограничение
 * pool'а pHash-матчинга ускоряет поиск и снижает false-positive'ы —
 * например, чертёж «Пулемёт» не должен матчиться с оружием «Пулемёт».
 */
const INVENTORY_CATALOGS = [
  'ammo',
  'components',
  'equipment',
  'items',
  'loot',
  'ore',
  'weapons',
  'blueprints',
];

export async function findInventoryCorner(
  captured: CapturedWindow
): Promise<InventoryCorner | null> {
  return invoke<InventoryCorner | null>('find_inventory_corner', {
    pngBase64: captured.png_base64,
  });
}

export interface PageResult {
  items: Recognized[];
  /** Найденный угол UI-рамки инвентаря — null, если matching провалился.
   *  Нужен UI-слою для визуализации оверлея на скрине. */
  corner: InventoryCorner | null;
}

export async function recognizePage(
  captured: CapturedWindow,
  sector: Sector = DEFAULT_INVENTORY_SECTOR
): Promise<PageResult> {
  // Угол рамки ищем матчингом, но геометрию кропа он больше НЕ задаёт —
  // это делает нормализованный сектор. corner остаётся подсказкой для
  // оверлея (красная рамка «где рамка по матчингу»); распознавание не
  // завязано на успех матчинга и работает даже при corner === null.
  const corner = await findInventoryCorner(captured);
  const source = await decodeCapturedToCanvas(captured);

  const results: Recognized[] = [];

  for (const cell of sectorCells(sector, source.width, source.height)) {
    const cellX = Math.round(cell.x);
    const cellY = Math.round(cell.y);
    const cellW = Math.round(cell.w);
    const cellH = Math.round(cell.h);

    // Вырожденная или вылезшая за скрин ячейка — скип.
    if (cellW <= 0 || cellH <= 0) continue;
    if (cellX + cellW > source.width || cellY + cellH > source.height) continue;

    // Верхние ~75% ячейки — иконка предмета, нижние ~25% — цифра
    // количества. Разделение эмпирическое, подобранное под UI игры;
    // если UI поменяется — правим здесь.
    const iconH = Math.round(cellH * 0.75);
    const countH = cellH - iconH;

    const iconCanvas = cropToCanvas(source, cellX, cellY, cellW, iconH);
    const countCanvas = cropToCanvas(source, cellX, cellY + iconH, cellW, countH);

    const hash = computePHash(iconCanvas);
    const match = matchNearest(hash, { preferCatalogs: INVENTORY_CATALOGS });
    const count = await recognizeCount(countCanvas);

    // Ячейка без числа = скорее всего пустой слот инвентаря; скипаем.
    if (count === null || count === 0) continue;

    const cellDataUrl = iconCanvas.toDataURL('image/png');

    if (!match || match.confidence < 0.6) {
      results.push({
        ...unresolved(cellDataUrl),
        count,
      });
      continue;
    }

    results.push({
      item_key: match.item_key,
      catalog: match.catalog,
      count,
      confidence: match.confidence,
      cell_data_url: cellDataUrl,
    });
  }

  return { items: results, corner };
}
