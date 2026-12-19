import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BduiRenderer } from '@/features/automation/BduiRenderer';
import { boundSectorKey } from '@/automation/ir';
import { bus } from '@/automation/events';
import type { Sector, UiNode } from '@/automation/types';

describe('BduiRenderer', () => {
  beforeEach(() => bus.clearLog());

  it('рендерит дерево из реестра (page → heading/text)', () => {
    const node: UiNode = {
      type: 'page',
      children: [
        { type: 'heading', props: { text: 'Заголовок', level: 2 } },
        { type: 'text', props: { text: 'Абзац', muted: true } },
      ],
    };
    render(<BduiRenderer node={node} />);
    expect(screen.getByRole('heading', { name: 'Заголовок' })).toBeInTheDocument();
    expect(screen.getByText('Абзац')).toBeInTheDocument();
  });

  it('неизвестный тип не роняет дерево, а рисует маркер', () => {
    render(<BduiRenderer node={{ type: 'no-such-component' }} />);
    expect(screen.getByText(/Неизвестный компонент: no-such-component/)).toBeInTheDocument();
  });

  it('кнопка эмитит событие в шину по клику', async () => {
    const node: UiNode = { type: 'button', props: { label: 'Жми', emit: 'demo.trigger' } };
    render(<BduiRenderer node={node} />);
    await userEvent.click(screen.getByRole('button', { name: 'Жми' }));
    expect(bus.getLog()[0]?.type).toBe('demo.trigger');
  });

  it('sector-preview показывает привязанный сектор', () => {
    const sector: Sector = {
      id: 'grid',
      name: 'Витрина',
      kind: 'grid',
      rect: { x: 0.1, y: 0.2, w: 0.3, h: 0.4 },
      grid: { cols: 3, rows: 5 },
    };
    const node: UiNode = {
      type: 'sector-preview',
      props: { sector: 'grid', [boundSectorKey]: sector },
    };
    render(<BduiRenderer node={node} />);
    expect(screen.getByText('Витрина')).toBeInTheDocument();
    expect(screen.getByText(/x=0.100/)).toBeInTheDocument();
  });

  it('sector-preview без привязки показывает ошибку', () => {
    render(<BduiRenderer node={{ type: 'sector-preview', props: { sector: 'x' } }} />);
    expect(screen.getByText(/Сектор не найден: x/)).toBeInTheDocument();
  });

  it('capture-view перерисовывает снимок по flow.result со своим target', () => {
    const node: UiNode = { type: 'capture-view', props: { target: 'shot', label: 'Витрина' } };
    render(<BduiRenderer node={node} />);
    expect(screen.getByText(/Ещё не снято/)).toBeInTheDocument();

    const dataUrl = 'data:image/png;base64,AAAA';
    act(() => {
      bus.emit('flow.result', { target: 'shot', value: { sector: 'grid', image: dataUrl } });
    });
    expect(screen.getByRole('img', { name: 'Витрина' })).toHaveAttribute('src', dataUrl);
    expect(screen.getByText('снято ×1')).toBeInTheDocument();
  });

  it('capture-view игнорирует flow.result с чужим target', () => {
    render(<BduiRenderer node={{ type: 'capture-view', props: { target: 'shot' } }} />);
    act(() => {
      bus.emit('flow.result', { target: 'other', value: 'data:image/png;base64,ZZ' });
    });
    expect(screen.getByText(/Ещё не снято/)).toBeInTheDocument();
  });
});
