import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { registry } from '@/features/automation/registry';
import { bus } from '@/automation/events';
import type { UiNode } from '@/automation/types';

function renderNode(node: UiNode) {
  const Comp = registry[node.type];
  return render(<Comp node={node} />);
}

describe('registry-компоненты', () => {
  beforeEach(() => bus.clearLog());

  it('heading уровня 1 → h1', () => {
    renderNode({ type: 'heading', props: { text: 'H1', level: 1 } });
    expect(screen.getByRole('heading', { level: 1, name: 'H1' })).toBeInTheDocument();
  });

  it('heading уровня 3 → h3', () => {
    renderNode({ type: 'heading', props: { text: 'H3', level: 3 } });
    expect(screen.getByRole('heading', { level: 3, name: 'H3' })).toBeInTheDocument();
  });

  it('heading без level → h2 по умолчанию', () => {
    renderNode({ type: 'heading', props: { text: 'H2' } });
    expect(screen.getByRole('heading', { level: 2, name: 'H2' })).toBeInTheDocument();
  });

  it('section с заголовком рисует h2', () => {
    const Section = registry.section;
    render(<Section node={{ type: 'section', props: { title: 'Секция' } }} />);
    expect(screen.getByRole('heading', { name: 'Секция' })).toBeInTheDocument();
  });

  it('section без title не рисует заголовок', () => {
    const Section = registry.section;
    const { container } = render(
      <Section node={{ type: 'section' }}>
        <span>тело</span>
      </Section>
    );
    expect(container.querySelector('h2')).toBeNull();
    expect(screen.getByText('тело')).toBeInTheDocument();
  });

  it('button без emit не эмитит по клику', async () => {
    renderNode({ type: 'button', props: { label: 'Тихо' } });
    await userEvent.click(screen.getByRole('button', { name: 'Тихо' }));
    expect(bus.getLog()).toEqual([]);
  });

  it('button без label → дефолтная подпись', () => {
    renderNode({ type: 'button' });
    expect(screen.getByRole('button', { name: 'Кнопка' })).toBeInTheDocument();
  });

  it('text без muted рендерит обычный абзац', () => {
    const Text = registry.text;
    const { container } = render(<Text node={{ type: 'text', props: { text: 'Абз' } }} />);
    const p = container.querySelector('p');
    expect(p?.className).toBe('');
    expect(p?.textContent).toBe('Абз');
  });
});
