import { useEffect, useRef } from 'react';
import type { CapturedWindow } from '@/types';
import type { InventoryCorner } from '@/pipeline/recognize';
import type { Sector } from '@/automation/types';
import { drawAnnotatedCapture, loadImageFromBase64 } from '@/utils/annotateCanvas';

interface CaptureViewProps {
  captured: CapturedWindow;
  /** Найденный угол UI-рамки инвентаря (null = matching провалился). */
  corner: InventoryCorner | null;
  /** Grid-сектор инвентаря — для оверлея ячеек (нормализованные координаты). */
  sector: Sector;
}

/**
 * Показывает PNG-скрин окна с оверлеем: красная рамка вокруг найденного
 * угла инвентаря (подсказка матчинга) + жёлтая сетка ячеек grid-сектора.
 * Оверлей рисуется на canvas — двигая/ресайзя сектор в маркере, сразу
 * видно, где будет crop.
 */
export function CaptureView({ captured, corner, sector }: CaptureViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let cancelled = false;
    loadImageFromBase64(captured.png_base64)
      .then((img) => {
        if (cancelled) return;
        drawAnnotatedCapture(canvas, img, corner, sector);
      })
      .catch((err) => {
        console.warn('CaptureView: не удалось декодировать PNG скрина', err);
      });
    return () => {
      cancelled = true;
    };
  }, [captured, corner, sector]);

  const confidence = corner ? 1 - corner.score : 0;

  return (
    <div className="capture-view">
      <p className="muted">
        <strong>{captured.title}</strong> · {captured.width}×{captured.height} px
        {corner ? (
          <>
            {' · '}рамка найдена: x={corner.x}, y={corner.y}, conf={(confidence * 100).toFixed(0)}%
          </>
        ) : (
          <>
            {' · '}
            <span style={{ color: '#b00020' }}>
              рамка инвентаря не найдена — открой инвентарь в игре и переснимай
            </span>
          </>
        )}
      </p>
      <canvas ref={canvasRef} className="capture-image" />
    </div>
  );
}
