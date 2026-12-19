import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EventLog } from '@/features/automation/EventLog';
import { bus } from '@/automation/events';

describe('EventLog', () => {
  beforeEach(() => bus.clearLog());

  it('пустой лог показывает заглушку', () => {
    render(<EventLog />);
    expect(screen.getByText('Событий пока нет.')).toBeInTheDocument();
  });

  it('отображает эмитнутые события с типом и payload', () => {
    render(<EventLog />);
    act(() => {
      bus.emit('sector.added', { id: 'z1' });
    });
    expect(screen.getByText('sector.added')).toBeInTheDocument();
    expect(screen.getByText(/"id":"z1"/)).toBeInTheDocument();
  });

  it('кнопка «Очистить» опустошает лог', async () => {
    render(<EventLog />);
    act(() => {
      bus.emit('a');
    });
    expect(screen.getByText('a')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Очистить' }));
    expect(screen.getByText('Событий пока нет.')).toBeInTheDocument();
  });
});
