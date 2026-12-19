import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { WindowList } from '@/components/WindowList';
import { SectorEditor } from '@/features/automation/SectorEditor';
import { EventLog } from '@/features/automation/EventLog';
import { BduiRenderer } from '@/features/automation/BduiRenderer';
import { FlowRunner } from '@/features/automation/FlowRunner';
import { ConfigEditor } from '@/features/automation/ConfigEditor';
import { bus } from '@/automation/events';
import { loadAutomationConfig } from '@/automation/loader';
import { loadMaterializedUI } from '@/automation/ir';
import { createFlowEngine, type FlowEngine } from '@/automation/flowEngine';
import { createStore } from '@/utils/store';
import type { Rect, Sector, UiNode } from '@/automation/types';
import type { CapturedWindow } from '@/types';
import '@/features/automation/automation.css';

const CONFIG_ID = 'raid-inventory';

function sectorsKey(id: string): string {
  return `automation:sectors:${id}`;
}

function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}

export function AutomationView() {
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [titlePattern, setTitlePattern] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ui, setUi] = useState<UiNode | null>(null);
  const [uiMeta, setUiMeta] = useState<{ source: string; fromCache: boolean; hash: string } | null>(
    null
  );
  const [engine, setEngine] = useState<FlowEngine | null>(null);
  // Бампается редактором после сохранения/сброса — перезапускает загрузку
  // секторов, ui и флоу, чтобы правки конфига применились без перезагрузки.
  const [reloadNonce, setReloadNonce] = useState(0);
  const storeRef = useRef(createStore());
  // Текущая подложка как «снимок» для dry-run захвата: движок читает ref в
  // момент джобы capture, поэтому всегда берёт свежее изображение.
  const backdropRef = useRef<string | null>(null);

  // Секторы: приоритет — пользовательские правки из стора; если их нет,
  // сеем дефолтами конфига (тот же источник, что и бандл/GitHub-raw).
  useEffect(() => {
    void (async () => {
      const stored = await storeRef.current.get<Sector[]>(sectorsKey(CONFIG_ID));
      if (stored && stored.length > 0) {
        setSectors(stored);
        return;
      }
      const res = await loadAutomationConfig(CONFIG_ID);
      if (res.config) setSectors(res.config.sectors);
    })();
  }, [reloadNonce]);

  // Генеративный UI: материализуем IR один раз (кэш по контент-хешу) и
  // рендерим готовое дерево. Ошибки валидации/парсинга — в шину событий.
  useEffect(() => {
    void (async () => {
      const res = await loadMaterializedUI(CONFIG_ID);
      setUi(res.ui);
      setUiMeta({ source: res.source, fromCache: res.fromCache, hash: res.hash });
      for (const err of res.errors) bus.emit('config.error', { message: err });
    })();
  }, [reloadNonce]);

  // Флоу из конфига → xstate-движок. Подписывает триггеры на шину: эмит
  // события-триггера (в т.ч. от BDUI-кнопки) прогоняет флоу в dry-run.
  useEffect(() => {
    let created: FlowEngine | null = null;
    let disposed = false;
    void (async () => {
      const res = await loadAutomationConfig(CONFIG_ID);
      if (disposed || !res.config || res.config.flows.length === 0) return;
      created = createFlowEngine(res.config.flows, {
        dryCapture: (sector) => ({ sector, image: backdropRef.current }),
      });
      setEngine(created);
    })();
    return () => {
      disposed = true;
      created?.dispose();
    };
  }, [reloadNonce]);

  function persist(next: Sector[]) {
    setSectors(next);
    void (async () => {
      await storeRef.current.set(sectorsKey(CONFIG_ID), next);
      await storeRef.current.save();
    })();
  }

  function updateRect(id: string, rect: Rect) {
    persist(sectors.map((s) => (s.id === id ? { ...s, rect } : s)));
  }

  function patchSelected(patch: Partial<Sector>) {
    if (!selectedId) return;
    persist(sectors.map((s) => (s.id === selectedId ? ({ ...s, ...patch } as Sector) : s)));
  }

  function addSector(kind: Sector['kind']) {
    const id = newId(kind);
    const sector: Sector = {
      id,
      name: kind === 'grid' ? 'Новая сетка' : 'Новая зона',
      kind,
      rect: { x: 0.4, y: 0.4, w: 0.2, h: 0.2 },
      grid: kind === 'grid' ? { cols: 3, rows: 5 } : undefined,
    };
    persist([...sectors, sector]);
    setSelectedId(id);
    bus.emit('sector.added', { id, kind });
  }

  function deleteSelected() {
    if (!selectedId) return;
    persist(sectors.filter((s) => s.id !== selectedId));
    bus.emit('sector.deleted', { id: selectedId });
    setSelectedId(null);
  }

  async function captureBackdrop() {
    setError(null);
    if (!isTauri()) {
      setError('Захват окна доступен только в Tauri. В браузере загрузи изображение файлом ниже.');
      return;
    }
    if (!titlePattern.trim()) {
      setError('Сначала укажи часть заголовка целевого окна.');
      return;
    }
    try {
      const cap = await invoke<CapturedWindow>('capture_window', { titlePattern });
      const dataUrl = `data:image/png;base64,${cap.png_base64}`;
      setImageSrc(dataUrl);
      backdropRef.current = dataUrl;
      bus.emit('backdrop.captured', { title: cap.title, width: cap.width, height: cap.height });
    } catch (e) {
      setError(String(e));
    }
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImageSrc(dataUrl);
      backdropRef.current = dataUrl;
      bus.emit('backdrop.loaded', { name: file.name });
    };
    reader.readAsDataURL(file);
  }

  const selected = sectors.find((s) => s.id === selectedId) ?? null;

  return (
    <>
      <h1>Автоматизация — секторы</h1>

      <section className="section">
        <h2>Подложка</h2>
        <div className="row">
          <input
            value={titlePattern}
            onChange={(e) => setTitlePattern(e.currentTarget.value)}
            placeholder="Часть заголовка окна игры"
          />
          <button type="button" onClick={() => void captureBackdrop()}>
            Снять окно
          </button>
          <label className="auto-file">
            Загрузить изображение
            <input type="file" accept="image/*" onChange={onFile} />
          </label>
        </div>
        {error && (
          <p className="error">
            Ошибка: <code>{error}</code>
          </p>
        )}
        <p className="muted">
          Координаты секторов нормализованы (0..1) от размеров подложки — переживают смену
          разрешения. Тяни тело маркера, чтобы двигать; углы — чтобы менять размер.
        </p>
      </section>

      <div className="auto-layout">
        <section className="section auto-canvas">
          <h2>Секторы</h2>
          {imageSrc ? (
            <SectorEditor
              imageSrc={imageSrc}
              sectors={sectors}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onChange={updateRect}
            />
          ) : (
            <p className="muted">Сними окно или загрузи изображение, чтобы разметить секторы.</p>
          )}
        </section>

        <section className="section auto-panel">
          <h2>Разметка</h2>
          <div className="row">
            <button type="button" onClick={() => addSector('zone')}>
              + Зона
            </button>
            <button type="button" onClick={() => addSector('grid')}>
              + Сетка
            </button>
          </div>
          <ul className="auto-sectors">
            {sectors.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={`auto-sectors__item${s.id === selectedId ? ' is-selected' : ''}`}
                  onClick={() => setSelectedId(s.id)}
                >
                  <span className="auto-sectors__name">{s.name || s.id}</span>
                  <span className="auto-sectors__kind">{s.kind}</span>
                </button>
              </li>
            ))}
            {sectors.length === 0 && <li className="muted">Секторов пока нет.</li>}
          </ul>

          {selected && (
            <div className="auto-props">
              <label className="auto-field">
                Имя
                <input
                  value={selected.name}
                  onChange={(e) => patchSelected({ name: e.currentTarget.value })}
                />
              </label>
              <label className="auto-field">
                Тип
                <select
                  value={selected.kind}
                  onChange={(e) => {
                    const kind = e.currentTarget.value as Sector['kind'];
                    patchSelected({
                      kind,
                      grid: kind === 'grid' ? (selected.grid ?? { cols: 3, rows: 5 }) : undefined,
                    });
                  }}
                >
                  <option value="zone">zone</option>
                  <option value="grid">grid</option>
                </select>
              </label>
              {selected.kind === 'grid' && selected.grid && (
                <div className="row">
                  <label className="auto-field">
                    Колонки
                    <input
                      type="number"
                      min={1}
                      value={selected.grid.cols}
                      onChange={(e) =>
                        patchSelected({
                          grid: {
                            cols: Math.max(1, Number(e.currentTarget.value) || 1),
                            rows: selected.grid!.rows,
                          },
                        })
                      }
                    />
                  </label>
                  <label className="auto-field">
                    Ряды
                    <input
                      type="number"
                      min={1}
                      value={selected.grid.rows}
                      onChange={(e) =>
                        patchSelected({
                          grid: {
                            cols: selected.grid!.cols,
                            rows: Math.max(1, Number(e.currentTarget.value) || 1),
                          },
                        })
                      }
                    />
                  </label>
                </div>
              )}
              <p className="muted auto-coords">
                x={selected.rect.x.toFixed(3)} y={selected.rect.y.toFixed(3)} w=
                {selected.rect.w.toFixed(3)} h={selected.rect.h.toFixed(3)}
              </p>
              <button type="button" className="auto-delete" onClick={deleteSelected}>
                Удалить сектор
              </button>
            </div>
          )}
        </section>
      </div>

      <section className="section">
        <h2>Конфиг (YAML)</h2>
        <p className="muted">
          Правки валидируются по схеме на лету и кладутся в пользовательский слой (высший приоритет
          при загрузке). Секторы, ui и флоу перечитываются сразу после сохранения. Сброс возвращает
          конфиг к дефолту.
        </p>
        <ConfigEditor id={CONFIG_ID} onApplied={() => setReloadNonce((n) => n + 1)} />
      </section>

      <section className="section">
        <h2>Генеративный UI (из YAML)</h2>
        {uiMeta && (
          <p className="muted">
            Источник: {uiMeta.source} · хеш: <code>{uiMeta.hash}</code> ·{' '}
            {uiMeta.fromCache ? 'IR из кэша' : 'материализован заново'}
          </p>
        )}
        {ui ? <BduiRenderer node={ui} /> : <p className="muted">В конфиге нет дерева ui.</p>}
      </section>

      <section className="section">
        <h2>Флоу (xstate, dry-run)</h2>
        <p className="muted">
          Каждый флоу подписан на своё событие-триггер. Кнопка «Следующая страница» выше эмитит{' '}
          <code>inventory.page.next</code> → флоу проигрывает джобы без реального клика; шаги видно
          в логе событий.
        </p>
        <FlowRunner engine={engine} />
      </section>

      <section className="section">
        <h2>Лог событий</h2>
        <EventLog />
      </section>

      <section className="section">
        <h2>Все окна ОС</h2>
        <WindowList onPick={(title) => setTitlePattern(title)} />
      </section>
    </>
  );
}
