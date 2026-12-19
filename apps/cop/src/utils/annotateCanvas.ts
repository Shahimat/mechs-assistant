import type { InventoryCorner } from '@/pipeline/recognize';
import { sectorCells } from '@/pipeline/gridCells';
import type { Sector } from '@/automation/types';

/**
 * Общая логика отрисовки скрина окна + оверлея (красная рамка вокруг
 * найденного угла инвентаря — подсказка матчинга + жёлтая сетка ячеек
 * grid-сектора с порядковыми номерами). Сетка рисуется из нормализованного
 * сектора и не зависит от угла. Используется в двух местах:
 *   - `CaptureView` для отображения на экране;
 *   - `diagnostic.ts` для генерации screenshot-annotated.png в ZIP.
 */
export function drawAnnotatedCapture(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  corner: InventoryCorner | null,
  sector: Sector
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  ctx.drawImage(image, 0, 0);

  if (corner) {
    ctx.strokeStyle = 'rgba(255, 0, 0, 0.95)';
    ctx.lineWidth = 2;
    ctx.strokeRect(corner.x, corner.y, corner.template_width, corner.template_height);
  }

  ctx.strokeStyle = 'rgba(255, 200, 0, 0.85)';
  ctx.lineWidth = 1;
  ctx.font = '11px monospace';
  ctx.fillStyle = 'rgba(255, 200, 0, 0.95)';
  const cols = sector.grid?.cols ?? 1;
  for (const cell of sectorCells(sector, canvas.width, canvas.height)) {
    ctx.strokeRect(cell.x, cell.y, cell.w, cell.h);
    ctx.fillText(String(cell.row * cols + cell.col + 1), cell.x + 3, cell.y + 12);
  }
}

export function loadImageFromBase64(pngBase64: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image decode failed'));
    img.src = `data:image/png;base64,${pngBase64}`;
  });
}
