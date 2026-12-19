import { createFlowEngine } from '@/automation/flowEngine';
import { bus } from '@/automation/events';
import type { Flow } from '@/automation/types';

const flow = (over: Partial<Flow> & Pick<Flow, 'jobs'>): Flow => ({
  id: 'f',
  trigger: 'go',
  ...over,
});

function logTypes(): string[] {
  return bus.getLog().map((e) => e.type);
}

describe('createFlowEngine', () => {
  beforeEach(() => bus.clearLog());

  it('эмит триггера запускает флоу до done', () => {
    const engine = createFlowEngine([
      flow({
        jobs: [
          { type: 'click', sector: 'btn' },
          { type: 'showResult', target: 'x' },
        ],
      }),
    ]);
    bus.emit('go');
    expect(logTypes()).toContain('flow.started');
    expect(logTypes()).toContain('flow.done');
    engine.dispose();
  });

  it('run(id) запускает флоу вручную без триггера', () => {
    const engine = createFlowEngine([flow({ jobs: [{ type: 'showResult', target: 'x' }] })]);
    engine.run('f');
    expect(logTypes()).toContain('flow.done');
    engine.dispose();
  });

  it('dispose отписывает триггеры — повторный эмит не запускает флоу', () => {
    const engine = createFlowEngine([flow({ jobs: [{ type: 'showResult', target: 'x' }] })]);
    engine.dispose();
    bus.clearLog();
    bus.emit('go');
    expect(logTypes()).not.toContain('flow.started');
  });

  it('waitForUserTrigger разбужается доменным событием шины', () => {
    const engine = createFlowEngine([
      flow({
        trigger: 'start',
        jobs: [
          { type: 'waitForUserTrigger', event: 'user.go' },
          { type: 'showResult', target: 'x' },
        ],
      }),
    ]);
    bus.emit('start');
    expect(engine.runs.get('f')?.actor.getSnapshot().value).toBe('job-0');
    bus.emit('user.go');
    expect(engine.runs.get('f')?.actor.getSnapshot().value).toBe('done');
    engine.dispose();
  });

  it('flow.input доставляет значение ожидающей джобе waitForInput', () => {
    const engine = createFlowEngine([
      flow({
        trigger: 'start',
        jobs: [
          { type: 'waitForInput', as: 'v' },
          { type: 'showResult', target: 'v' },
        ],
      }),
    ]);
    bus.emit('start');
    expect(engine.runs.get('f')?.actor.getSnapshot().value).toBe('job-0');
    bus.emit('flow.input', { as: 'v', value: 7 });
    expect(engine.runs.get('f')?.actor.getSnapshot().value).toBe('done');
    const result = bus.getLog().find((e) => e.type === 'flow.result');
    expect((result?.payload as { value?: unknown }).value).toBe(7);
    engine.dispose();
  });
});
