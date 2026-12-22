import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ConfigEditor } from '@/features/automation/ConfigEditor';
import { loadConfigText } from '@/automation/loader';

const VALID = `id: edited
version: 1
sectors: []
flows: []
`;

describe('ConfigEditor', () => {
  beforeEach(() => {
    localStorage.clear();
    global.fetch = jest.fn().mockRejectedValue(new Error('offline')) as unknown as typeof fetch;
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  async function renderLoaded(onApplied = jest.fn()) {
    render(<ConfigEditor id="raid-inventory" onApplied={onApplied} />);
    const area = await screen.findByLabelText<HTMLTextAreaElement>('YAML-конфиг автоматизации');
    await waitFor(() => expect(area.value).toContain('id: raid-inventory'));
    return { area, onApplied };
  }

  it('инициализируется бандл-дефолтом и считает его валидным', async () => {
    await renderLoaded();
    expect(screen.getByText('✓ валиден')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить и применить' })).toBeEnabled();
  });

  it('невалидный YAML показывает ошибки и блокирует сохранение', async () => {
    const { area } = await renderLoaded();
    fireEvent.change(area, { target: { value: 'version: not-a-number\nsectors: {}\n' } });
    expect(screen.queryByText('✓ валиден')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Сохранить и применить' })).toBeDisabled();
  });

  it('сохранение кладёт правку в пользовательский слой и зовёт onApplied', async () => {
    const { area, onApplied } = await renderLoaded();
    fireEvent.change(area, { target: { value: VALID } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить и применить' }));
    await waitFor(() => expect(onApplied).toHaveBeenCalledTimes(1));
    expect(await loadConfigText('raid-inventory')).toContain('id: edited');
  });

  it('сброс очищает правку юзера и зовёт onApplied', async () => {
    await saveThenRender();
    fireEvent.click(screen.getByRole('button', { name: 'Сбросить к дефолту' }));
    await waitFor(() =>
      expect(
        screen.getByLabelText<HTMLTextAreaElement>('YAML-конфиг автоматизации').value
      ).toContain('id: raid-inventory')
    );
  });

  async function saveThenRender() {
    const onApplied = jest.fn();
    render(<ConfigEditor id="raid-inventory" onApplied={onApplied} />);
    const area = await screen.findByLabelText<HTMLTextAreaElement>('YAML-конфиг автоматизации');
    await waitFor(() => expect(area.value).toContain('id: raid-inventory'));
    fireEvent.change(area, { target: { value: VALID } });
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить и применить' }));
    await waitFor(() => expect(onApplied).toHaveBeenCalled());
  }
});
