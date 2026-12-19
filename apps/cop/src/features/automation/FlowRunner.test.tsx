import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FlowRunner } from '@/features/automation/FlowRunner';
import { createFlowEngine } from '@/automation/flowEngine';
import { bus } from '@/automation/events';
import type { Flow } from '@/automation/types';

describe('FlowRunner', () => {
  beforeEach(() => bus.clearLog());

  it('без движка показывает заглушку', () => {
    render(<FlowRunner engine={null} />);
    expect(screen.getByText('Флоу в конфиге нет.')).toBeInTheDocument();
  });

  it('рисует флоу и запускает его по кнопке (idle → завершён)', async () => {
    const flow: Flow = {
      id: 'demo',
      trigger: 'go',
      jobs: [
        { type: 'capture', sector: 'grid', as: 'shot' },
        { type: 'showResult', target: 'shot' },
      ],
    };
    const engine = createFlowEngine([flow]);

    render(<FlowRunner engine={engine} />);
    expect(screen.getByText('demo')).toBeInTheDocument();
    expect(screen.getByText('ожидает триггера')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Запустить (dry-run)' }));
    expect(screen.getByText('завершён')).toBeInTheDocument();
    expect(screen.getByText(/захвачено: shot/)).toBeInTheDocument();

    engine.dispose();
  });
});
