import { createActor } from 'xstate';
import { buildFlowMachine, type FlowDeps } from '@/automation/flowMachine';
import type { Flow } from '@/automation/types';

interface Emitted {
  type: string;
  payload?: unknown;
}

function collector(dryCapture?: FlowDeps['dryCapture']) {
  const events: Emitted[] = [];
  const deps: FlowDeps = { emit: (type, payload) => events.push({ type, payload }), dryCapture };
  return { events, deps };
}

const flow = (jobs: Flow['jobs']): Flow => ({ id: 'f', trigger: 't', jobs });

describe('buildFlowMachine — линейный прогон', () => {
  it('click → wait → capture → showResult доходит до done', () => {
    jest.useFakeTimers();
    const { events, deps } = collector();
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'click', sector: 'btn' },
          { type: 'wait', ms: 250 },
          { type: 'capture', sector: 'grid', as: 'shot' },
          { type: 'showResult', target: 'shot' },
        ]),
        deps
      )
    ).start();

    actor.send({ type: 'START' });
    // Застряли на таймере wait (job-1), пока не истечёт 250мс.
    expect(actor.getSnapshot().value).toBe('job-1');

    jest.advanceTimersByTime(250);
    expect(actor.getSnapshot().value).toBe('done');

    expect(events.map((e) => e.type)).toEqual([
      'flow.started',
      'flow.job',
      'flow.job',
      'flow.job',
      'flow.result',
      'flow.done',
    ]);
    jest.useRealTimers();
  });

  it('capture кладёт dry-run значение в bag, showResult его возвращает', () => {
    const { events, deps } = collector();
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'capture', sector: 'grid', as: 'shot' },
          { type: 'showResult', target: 'shot' },
        ]),
        deps
      )
    ).start();

    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('done');
    const result = events.find((e) => e.type === 'flow.result');
    expect(result?.payload).toEqual({
      index: 1,
      target: 'shot',
      value: { sector: 'grid', dryRun: true },
    });
  });

  it('dryCapture подменяет значение захвата', () => {
    const { events, deps } = collector((sector) => `png:${sector}`);
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'capture', sector: 'grid', as: 'shot' },
          { type: 'showResult', target: 'shot' },
        ]),
        deps
      )
    ).start();
    actor.send({ type: 'START' });
    const result = events.find((e) => e.type === 'flow.result');
    expect((result?.payload as { value?: unknown }).value).toBe('png:grid');
  });

  it('type и key эмитят flow.job и проходят насквозь', () => {
    const { events, deps } = collector();
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'type', text: 'hi' },
          { type: 'key', combo: 'Ctrl+C' },
        ]),
        deps
      )
    ).start();
    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('done');
    expect(events.filter((e) => e.type === 'flow.job')).toHaveLength(2);
  });
});

describe('buildFlowMachine — ожидания', () => {
  it('waitForUserTrigger просыпается только на своё имя события', () => {
    const { deps } = collector();
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'waitForUserTrigger', event: 'go' },
          { type: 'showResult', target: 'x' },
        ]),
        deps
      )
    ).start();

    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('job-0');
    actor.send({ type: 'FLOW.USER_TRIGGER', event: 'nope' });
    expect(actor.getSnapshot().value).toBe('job-0');
    actor.send({ type: 'FLOW.USER_TRIGGER', event: 'go' });
    expect(actor.getSnapshot().value).toBe('done');
  });

  it('waitForInput кладёт значение по совпадению as', () => {
    const { events, deps } = collector();
    const actor = createActor(
      buildFlowMachine(
        flow([
          { type: 'waitForInput', as: 'answer' },
          { type: 'showResult', target: 'answer' },
        ]),
        deps
      )
    ).start();

    actor.send({ type: 'START' });
    actor.send({ type: 'FLOW.INPUT', as: 'other', value: 1 });
    expect(actor.getSnapshot().value).toBe('job-0');
    actor.send({ type: 'FLOW.INPUT', as: 'answer', value: 42 });
    expect(actor.getSnapshot().value).toBe('done');
    expect(
      (events.find((e) => e.type === 'flow.result')?.payload as { value?: unknown }).value
    ).toBe(42);
  });
});

describe('buildFlowMachine — управление', () => {
  it('пустой флоу по START сразу в done', () => {
    const { events, deps } = collector();
    const actor = createActor(buildFlowMachine(flow([]), deps)).start();
    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('done');
    expect(events.map((e) => e.type)).toEqual(['flow.started', 'flow.done']);
  });

  it('повторный START перезапускает флоу с чистым bag', () => {
    const { events, deps } = collector();
    const actor = createActor(
      buildFlowMachine(flow([{ type: 'capture', sector: 'g', as: 'shot' }]), deps)
    ).start();
    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('done');
    actor.send({ type: 'START' });
    expect(actor.getSnapshot().value).toBe('done');
    expect(events.filter((e) => e.type === 'flow.started')).toHaveLength(2);
  });
});
