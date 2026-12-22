import { zipSync, strToU8 } from 'fflate';
import { invoke } from '@tauri-apps/api/core';
import { save } from '@tauri-apps/plugin-dialog';
import type { CapturedWindow, Recognized } from '@/types';
import type { InventoryCorner } from './recognize';
import type { Sector } from '@/automation/types';
import { sectorCells } from './gridCells';
import { drawAnnotatedCapture, loadImageFromBase64 } from '@/utils/annotateCanvas';

/**
 * Phase K: сборка диагностического ZIP с полным контекстом сессии для
 * отправки агенту одним файлом (без скроллинга и множественных скринов).
 *
 * Содержимое ZIP:
 *   - meta.json         — параметры сессии (title, dims, corner, sector, recognized[])
 *   - screenshot-raw.png — оригинальный PNG окна из Rust capture_window
 *   - screenshot-annotated.png — тот же скрин + красный контур угла +
 *                                жёлтая сетка ячеек с номерами
 *   - cells/<row>-<col>-icon.png  — верхние 75% каждой ячейки (что видит pHash)
 *   - cells/<row>-<col>-count.png — нижние 25% ячейки (что видит OCR)
 *   - console.log       — warn/error за сессию (перехвачены в App.tsx)
 */

export interface DiagnosticState {
  captured: CapturedWindow | null;
  corner: InventoryCorner | null;
  sector: Sector;
  recognized: Recognized[];
  seriesPageCount: number;
  /** Собирается через глобальный перехват console.warn/error в App.tsx. */
  logLines: string[];
}

async function canvasToPngBytes(canvas: HTMLCanvasElement): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return reject(new Error('canvas.toBlob вернул null'));
      resolve(new Uint8Array(await blob.arrayBuffer()));
    }, 'image/png');
  });
}

function base64ToBytes(base64: string): Uint8Array {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function cropToCanvas(
  source: HTMLCanvasElement,
  x: number,
  y: number,
  w: number,
  h: number
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('2D context недоступен');
  ctx.drawImage(source, x, y, w, h, 0, 0, w, h);
  return c;
}

export async function buildDiagnosticZip(state: DiagnosticState): Promise<Uint8Array> {
  const files: Record<string, Uint8Array> = {};
  const timestamp = new Date().toISOString();

  const meta = {
    timestamp,
    captured: state.captured
      ? {
          title: state.captured.title,
          width: state.captured.width,
          height: state.captured.height,
        }
      : null,
    corner: state.corner,
    sector: state.sector,
    recognized: state.recognized.map((r) => ({
      item_key: r.item_key,
      catalog: r.catalog,
      count: r.count,
      confidence: r.confidence,
      unresolved: r.unresolved ?? false,
    })),
    seriesPageCount: state.seriesPageCount,
    userAgent: navigator.userAgent,
  };
  files['meta.json'] = strToU8(JSON.stringify(meta, null, 2));
  files['console.log'] = strToU8((state.logLines.join('\n') || '(лог пуст)') + '\n');

  if (state.captured) {
    files['screenshot-raw.png'] = base64ToBytes(state.captured.png_base64);

    const img = await loadImageFromBase64(state.captured.png_base64);

    const annotated = document.createElement('canvas');
    drawAnnotatedCapture(annotated, img, state.corner, state.sector);
    files['screenshot-annotated.png'] = await canvasToPngBytes(annotated);

    // Cell crops из grid-сектора (нормализованные координаты, не зависят от
    // угла). Кроп по тем же правилам, что в `recognizePage`: верхние 75%
    // высоты ячейки = иконка (pHash), нижние 25% = цифра (OCR).
    const source = document.createElement('canvas');
    source.width = img.naturalWidth;
    source.height = img.naturalHeight;
    source.getContext('2d')!.drawImage(img, 0, 0);

    for (const cell of sectorCells(state.sector, source.width, source.height)) {
      const cellX = Math.round(cell.x);
      const cellY = Math.round(cell.y);
      const cellW = Math.round(cell.w);
      const cellH = Math.round(cell.h);
      if (cellW <= 0 || cellH <= 0) continue;
      if (cellX + cellW > source.width || cellY + cellH > source.height) continue;

      const iconH = Math.round(cellH * 0.75);
      const countH = cellH - iconH;
      const iconCanvas = cropToCanvas(source, cellX, cellY, cellW, iconH);
      const countCanvas = cropToCanvas(source, cellX, cellY + iconH, cellW, countH);
      files[`cells/${cell.row}-${cell.col}-icon.png`] = await canvasToPngBytes(iconCanvas);
      files[`cells/${cell.row}-${cell.col}-count.png`] = await canvasToPngBytes(countCanvas);
    }
  }

  return zipSync(files);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/**
 * Открывает системный диалог сохранения (`tauri-plugin-dialog`), даёт
 * юзеру самому выбрать путь, затем пишет ZIP по этому пути через
 * Rust-команду `write_file_base64`. Возвращает выбранный путь или null,
 * если пользователь отменил диалог.
 */
export async function saveZip(bytes: Uint8Array, defaultName: string): Promise<string | null> {
  const path = await save({
    defaultPath: defaultName,
    filters: [{ name: 'ZIP-архив', extensions: ['zip'] }],
  });
  if (!path) return null;
  await invoke('write_file_base64', { path, contentsBase64: bytesToBase64(bytes) });
  return path;
}
