import { bus, useEventLog, type AppEvent } from '@/automation/events';

function formatTime(ts: number): string {
  return new Date(ts).toLocaleTimeString('ru-RU', { hour12: false });
}

function previewPayload(payload: unknown): string | null {
  if (payload === undefined) return null;
  try {
    return JSON.stringify(payload);
  } catch {
    return String(payload);
  }
}

// Лента последних событий шины — диагностика для отладки флоу и разметки.
export function EventLog() {
  const log = useEventLog();
  return (
    <div className="event-log">
      <div className="event-log__head">
        <span className="muted">Событий: {log.length}</span>
        <button type="button" onClick={() => bus.clearLog()} disabled={log.length === 0}>
          Очистить
        </button>
      </div>
      {log.length === 0 ? (
        <p className="muted">Событий пока нет.</p>
      ) : (
        <ul className="event-log__list">
          {log.map((e: AppEvent) => {
            const payload = previewPayload(e.payload);
            return (
              <li key={e.id} className="event-log__item">
                <span className="event-log__time">{formatTime(e.ts)}</span>
                <span className="event-log__type">{e.type}</span>
                {payload && <span className="event-log__payload">{payload}</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
