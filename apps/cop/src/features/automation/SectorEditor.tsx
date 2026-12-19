import type { PointerEvent as ReactPointerEvent } from 'react';
import type { Rect, Sector } from '@/automation/types';
import { nextRect, type DragMode } from '@/features/automation/dragMath';

interface SectorEditorProps {
  // Подложка — data-URL PNG (скрин окна в Tauri либо загруженный файл в браузере).
  imageSrc: string;
  sectors: Sector[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onChange: (id: string, rect: Rect) => void;
}

// Координаты секторов нормализованы 0..1 от бокса подложки — переживают
// смену разрешения/ресайз окна. Пиксели считаем только на лету из
// getBoundingClientRect текущей подложки.
export function SectorEditor({
  imageSrc,
  sectors,
  selectedId,
  onSelect,
  onChange,
}: SectorEditorProps) {
  // Драг живёт полностью внутри одного pointerdown: замыкаемся на стартовый
  // rect и размеры бокса, слушаем pointermove/up на document. Контейнер-бокс
  // достаём из события (closest), без React-ref.
  function startDrag(e: ReactPointerEvent, sector: Sector, mode: DragMode) {
    e.stopPropagation();
    const box = e.currentTarget.closest('.sector-editor');
    if (!(box instanceof HTMLElement)) return;
    const b = box.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const rect0 = sector.rect;
    onSelect(sector.id);
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - startX) / b.width;
      const dy = (ev.clientY - startY) / b.height;
      onChange(sector.id, nextRect(rect0, mode, dx, dy));
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  return (
    <div className="sector-editor">
      <img className="sector-editor__backdrop" src={imageSrc} alt="Подложка" draggable={false} />
      {sectors.map((s) => {
        const selected = s.id === selectedId;
        return (
          <div
            key={s.id}
            className={`sector-rect${selected ? ' sector-rect--selected' : ''}`}
            style={{
              left: `${s.rect.x * 100}%`,
              top: `${s.rect.y * 100}%`,
              width: `${s.rect.w * 100}%`,
              height: `${s.rect.h * 100}%`,
            }}
            onPointerDown={(e) => startDrag(e, s, 'move')}
          >
            <span className="sector-rect__label">{s.name || s.id}</span>
            {s.kind === 'grid' && s.grid && <GridLines cols={s.grid.cols} rows={s.grid.rows} />}
            {selected &&
              (['nw', 'ne', 'sw', 'se'] as const).map((corner) => (
                <div
                  key={corner}
                  className={`sector-rect__handle sector-rect__handle--${corner}`}
                  onPointerDown={(e) => startDrag(e, s, corner)}
                />
              ))}
          </div>
        );
      })}
    </div>
  );
}

function GridLines({ cols, rows }: { cols: number; rows: number }) {
  return (
    <div className="sector-rect__grid">
      {Array.from({ length: cols - 1 }, (_, i) => (
        <div
          key={`c${i}`}
          className="sector-rect__grid-line sector-rect__grid-line--v"
          style={{ left: `${((i + 1) / cols) * 100}%` }}
        />
      ))}
      {Array.from({ length: rows - 1 }, (_, i) => (
        <div
          key={`r${i}`}
          className="sector-rect__grid-line sector-rect__grid-line--h"
          style={{ top: `${((i + 1) / rows) * 100}%` }}
        />
      ))}
    </div>
  );
}
