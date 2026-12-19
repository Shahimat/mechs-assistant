import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { bus } from '@/automation/events';
import { boundSectorKey } from '@/automation/ir';
import type { Sector, UiNode } from '@/automation/types';

// Реестр типовых компонентов BDUI: type узла → React-компонент. Бесповоротно
// «фичевые» вью (напр. рабочая область калькулятора) регистрируются здесь же
// по имени и ссылаются из YAML как обычный узел.
export interface BduiProps {
  node: UiNode;
  children?: ReactNode;
}

function str(node: UiNode, key: string): string | undefined {
  const v = node.props?.[key];
  return typeof v === 'string' ? v : undefined;
}

function bool(node: UiNode, key: string): boolean {
  return node.props?.[key] === true;
}

function Page({ children }: BduiProps) {
  return <div className="bdui-page">{children}</div>;
}

function Section({ node, children }: BduiProps) {
  const title = str(node, 'title');
  return (
    <section className="section">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}

function Heading({ node }: BduiProps) {
  const text = str(node, 'text') ?? '';
  const level = node.props?.level;
  if (level === 1) return <h1>{text}</h1>;
  if (level === 3) return <h3>{text}</h3>;
  return <h2>{text}</h2>;
}

function Text({ node }: BduiProps) {
  return <p className={bool(node, 'muted') ? 'muted' : undefined}>{str(node, 'text')}</p>;
}

function Row({ children }: BduiProps) {
  return <div className="row">{children}</div>;
}

// Кнопка эмитит событие в шину — так генеративный UI подключается к флоу.
function Button({ node }: BduiProps) {
  const label = str(node, 'label') ?? 'Кнопка';
  const emit = str(node, 'emit');
  return (
    <button type="button" onClick={() => emit && bus.emit(emit, { from: 'bdui-button' })}>
      {label}
    </button>
  );
}

function SectorPreview({ node }: BduiProps) {
  const sector = node.props?.[boundSectorKey] as Sector | undefined;
  const ref = str(node, 'sector');
  if (!sector) {
    return <p className="error">Сектор не найден: {ref ?? '(не задан)'}</p>;
  }
  const { x, y, w, h } = sector.rect;
  return (
    <div className="bdui-sector">
      <span className="bdui-sector__name">{sector.name || sector.id}</span>
      <span className="bdui-sector__kind">{sector.kind}</span>
      <span className="bdui-sector__rect">
        x={x.toFixed(3)} y={y.toFixed(3)} w={w.toFixed(3)} h={h.toFixed(3)}
      </span>
    </div>
  );
}

// Достаёт data-URL картинки из значения захвата: строка-URL или объект с
// полем image (dry-run кладёт { sector, image }). Иначе — картинки нет.
function captureImageSrc(value: unknown): string | null {
  if (typeof value === 'string' && value.startsWith('data:')) return value;
  if (value && typeof value === 'object' && 'image' in value) {
    const img = (value as { image?: unknown }).image;
    if (typeof img === 'string' && img.startsWith('data:')) return img;
  }
  return null;
}

// Замыкает сквозной цикл: подписан на flow.result и перерисовывает картинку
// снимком, когда флоу завершает showResult со своим target. Счётчик показывает,
// что цикл событие→флоу→сектор→рендер действительно отработал.
function CaptureView({ node }: BduiProps) {
  const target = str(node, 'target');
  const label = str(node, 'label') ?? 'Снимок';
  const [value, setValue] = useState<unknown>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    return bus.subscribeTo('flow.result', (e) => {
      const p = e.payload as { target?: string; value?: unknown } | undefined;
      if (p && p.target === target) {
        setValue(p.value);
        setCount((c) => c + 1);
      }
    });
  }, [target]);

  const src = captureImageSrc(value);
  return (
    <div className="bdui-capture">
      <div className="bdui-capture__head">
        <span className="bdui-capture__label">{label}</span>
        {count > 0 && <span className="bdui-capture__count">снято ×{count}</span>}
      </div>
      {src ? (
        <img className="bdui-capture__img" src={src} alt={label} />
      ) : (
        <p className="muted">Ещё не снято. Нажми кнопку выше — флоу проиграет захват.</p>
      )}
    </div>
  );
}

export const registry: Record<string, ComponentType<BduiProps>> = {
  page: Page,
  section: Section,
  heading: Heading,
  text: Text,
  row: Row,
  button: Button,
  'sector-preview': SectorPreview,
  'capture-view': CaptureView,
};
