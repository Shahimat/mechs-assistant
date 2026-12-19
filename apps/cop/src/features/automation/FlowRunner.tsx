import { useSelector } from '@xstate/react';
import type { FlowEngine, FlowRun } from '@/automation/flowEngine';

// Панель прогонов флоу. На каждый флоу — строка со статусом FSM (idle/job-N/
// done), кнопкой ручного dry-run запуска и текущим содержимым bag (захваты/
// вводы). Снапшот актора читается через useSelector — перерисовка на переходах.

function statusLabel(value: unknown): string {
  if (value === 'idle') return 'ожидает триггера';
  if (value === 'done') return 'завершён';
  if (typeof value === 'string' && value.startsWith('job-')) return `выполняется (${value})`;
  return String(value);
}

function FlowRow({ run, onRun }: { run: FlowRun; onRun: (id: string) => void }) {
  const value = useSelector(run.actor, (s) => s.value);
  const bag = useSelector(run.actor, (s) => s.context.bag);
  const bagKeys = Object.keys(bag);

  return (
    <li className="auto-flow">
      <div className="auto-flow__head">
        <span className="auto-flow__name">{run.flow.id}</span>
        <span className="auto-flow__status">{statusLabel(value)}</span>
        <button type="button" onClick={() => onRun(run.flow.id)}>
          Запустить (dry-run)
        </button>
      </div>
      <p className="muted auto-flow__meta">
        триггер: <code>{run.flow.trigger}</code> · джоб: {run.flow.jobs.length}
        {bagKeys.length > 0 && <> · захвачено: {bagKeys.join(', ')}</>}
      </p>
    </li>
  );
}

export function FlowRunner({ engine }: { engine: FlowEngine | null }) {
  if (!engine || engine.runs.size === 0) {
    return <p className="muted">Флоу в конфиге нет.</p>;
  }
  return (
    <ul className="auto-flows">
      {[...engine.runs.values()].map((run) => (
        <FlowRow key={run.flow.id} run={run} onRun={(id) => engine.run(id)} />
      ))}
    </ul>
  );
}
