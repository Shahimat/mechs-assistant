import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BduiRenderer } from '@/features/automation/BduiRenderer';
import { createFlowEngine } from '@/automation/flowEngine';
import { bus } from '@/automation/events';
import type { Flow, UiNode } from '@/automation/types';

// Сквозной срез эталонного кейса: BDUI-кнопка эмитит триггер → xstate-флоу
// проигрывает click/capture/showResult в dry-run → capture-view перерисовывается
// снимком. Весь цикл событие→флоу→сектор→рендер на одной шине, без Tauri.

describe('сквозной срез: событие → флоу → сектор → рендер', () => {
  beforeEach(() => bus.clearLog());

  it('клик по кнопке проигрывает флоу и обновляет capture-view снимком', async () => {
    const flow: Flow = {
      id: 'next-inventory-page',
      trigger: 'inventory.page.next',
      jobs: [
        { type: 'click', sector: 'next-page' },
        { type: 'capture', sector: 'inventory-grid', as: 'inventory-screenshot' },
        { type: 'showResult', target: 'inventory-screenshot' },
      ],
    };
    const engine = createFlowEngine([flow], {
      dryCapture: (sector) => ({ sector, image: 'data:image/png;base64,PAGE' }),
    });

    const ui: UiNode = {
      type: 'page',
      children: [
        { type: 'button', props: { label: 'Следующая страница', emit: 'inventory.page.next' } },
        { type: 'capture-view', props: { target: 'inventory-screenshot', label: 'Витрина' } },
      ],
    };
    render(<BduiRenderer node={ui} />);
    expect(screen.getByText(/Ещё не снято/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Следующая страница' }));

    expect(screen.getByRole('img', { name: 'Витрина' })).toHaveAttribute(
      'src',
      'data:image/png;base64,PAGE'
    );
    expect(screen.getByText('снято ×1')).toBeInTheDocument();
    expect(bus.getLog().some((e) => e.type === 'flow.done')).toBe(true);

    engine.dispose();
  });
});
