import { useEffect, useMemo, useState } from 'react';
import { parseConfigText } from '@/automation/parse';
import { validateConfig } from '@/automation/schema';
import { loadConfigText, saveUserConfig, clearUserConfig } from '@/automation/loader';

interface ConfigEditorProps {
  id: string;
  // Дёргается после сохранения/сброса — вызывающий перезагружает секторы,
  // ui и флоу с новым конфигом (live-применение без перезапуска).
  onApplied: () => void;
}

// Инлайн-валидация редактируемого текста: парс YAML → схема. Пустой список
// ошибок = валиден. Синтаксическую ошибку YAML ловим отдельно (parse бросает).
function validateText(text: string): string[] {
  let raw: unknown;
  try {
    raw = parseConfigText(text);
  } catch (e) {
    return [`YAML не распарсился: ${String(e)}`];
  }
  const res = validateConfig(raw);
  return res.ok ? [] : res.errors;
}

// Текстовый YAML-редактор конфига автоматизации со схема-валидацией inline.
// Сохранение кладёт правку в пользовательский слой (высший приоритет при
// загрузке); сброс — очищает его и возвращает к дефолтам.
export function ConfigEditor({ id, onApplied }: ConfigEditorProps) {
  const [text, setText] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const initial = await loadConfigText(id);
      if (cancelled) return;
      setText(initial);
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const errors = useMemo(() => validateText(text), [text]);
  const valid = errors.length === 0;

  async function save() {
    if (!valid || busy) return;
    setBusy(true);
    try {
      await saveUserConfig(id, text);
      onApplied();
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (busy) return;
    setBusy(true);
    try {
      await clearUserConfig(id);
      const initial = await loadConfigText(id);
      setText(initial);
      onApplied();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="config-editor">
      <textarea
        className="config-editor__area"
        value={text}
        spellCheck={false}
        disabled={!loaded}
        onChange={(e) => setText(e.currentTarget.value)}
        aria-label="YAML-конфиг автоматизации"
      />
      {valid ? (
        <p className="config-editor__status is-ok">✓ валиден</p>
      ) : (
        <ul className="config-editor__errors">
          {errors.map((err, i) => (
            <li key={i}>{err}</li>
          ))}
        </ul>
      )}
      <div className="row">
        <button type="button" onClick={() => void save()} disabled={!valid || busy}>
          Сохранить и применить
        </button>
        <button
          type="button"
          className="config-editor__reset"
          onClick={() => void reset()}
          disabled={busy}
        >
          Сбросить к дефолту
        </button>
      </div>
    </div>
  );
}
