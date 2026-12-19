import { assign, createMachine } from 'xstate';
import type { Flow, Job } from '@/automation/types';

// FSM одного флоу автоматизации. Флоу = линейная последовательность джоб из
// YAML; каждая джоба — состояние `job-N`. Управляющие события:
//   START               — запустить (перезапустить) флоу с нуля;
//   FLOW.INPUT          — доставить значение ожидающей джобе waitForInput;
//   FLOW.USER_TRIGGER   — разбудить джобу waitForUserTrigger по имени события.
// Побочные эффекты (emit в шину, dry-run захват) инжектятся через FlowDeps —
// машина остаётся тестируемой без реальной шины/Tauri.

export interface FlowContext {
  // Именованные значения захватов/вводов (ключ = job.as), доступны showResult.
  bag: Record<string, unknown>;
}

export type FlowMachineEvent =
  | { type: 'START' }
  | { type: 'FLOW.INPUT'; as: string; value: unknown }
  | { type: 'FLOW.USER_TRIGGER'; event: string };

type InputEvent = Extract<FlowMachineEvent, { type: 'FLOW.INPUT' }>;
type UserTriggerEvent = Extract<FlowMachineEvent, { type: 'FLOW.USER_TRIGGER' }>;

export interface FlowDeps {
  emit: (type: string, payload?: unknown) => void;
  // Dry-run результат захвата сектора (в реальном исполнении — PNG из
  // capture_window). По умолчанию — маркер-заглушка.
  dryCapture?: (sector: string) => unknown;
}

// Конфиг состояния собирается динамически из джобы, поэтому типы состояний/
// таргетов не выводятся литералами — xstate типизируем свободно (Record).
type StateConfig = Record<string, unknown>;

function jobState(job: Job, index: number, next: string, deps: FlowDeps): StateConfig {
  switch (job.type) {
    case 'click':
      return {
        entry: () => deps.emit('flow.job', { index, kind: 'click', sector: job.sector }),
        always: { target: next },
      };
    case 'type':
      return {
        entry: () => deps.emit('flow.job', { index, kind: 'type', text: job.text }),
        always: { target: next },
      };
    case 'key':
      return {
        entry: () => deps.emit('flow.job', { index, kind: 'key', combo: job.combo }),
        always: { target: next },
      };
    case 'wait':
      return {
        entry: () => deps.emit('flow.job', { index, kind: 'wait', ms: job.ms }),
        after: { [job.ms]: { target: next } },
      };
    case 'capture':
      return {
        entry: [
          () => deps.emit('flow.job', { index, kind: 'capture', sector: job.sector, as: job.as }),
          assign({
            bag: ({ context }: { context: FlowContext }) => ({
              ...context.bag,
              [job.as]: deps.dryCapture
                ? deps.dryCapture(job.sector)
                : { sector: job.sector, dryRun: true },
            }),
          }),
        ],
        always: { target: next },
      };
    case 'waitForInput':
      return {
        entry: () => deps.emit('flow.waiting', { index, kind: 'waitForInput', as: job.as }),
        on: {
          'FLOW.INPUT': {
            guard: ({ event }: { event: FlowMachineEvent }) => (event as InputEvent).as === job.as,
            actions: assign({
              bag: ({ context, event }: { context: FlowContext; event: FlowMachineEvent }) => ({
                ...context.bag,
                [job.as]: (event as InputEvent).value,
              }),
            }),
            target: next,
          },
        },
      };
    case 'waitForUserTrigger':
      return {
        entry: () =>
          deps.emit('flow.waiting', { index, kind: 'waitForUserTrigger', event: job.event }),
        on: {
          'FLOW.USER_TRIGGER': {
            guard: ({ event }: { event: FlowMachineEvent }) =>
              (event as UserTriggerEvent).event === job.event,
            target: next,
          },
        },
      };
    case 'showResult':
      return {
        entry: ({ context }: { context: FlowContext }) =>
          deps.emit('flow.result', { index, target: job.target, value: context.bag[job.target] }),
        always: { target: next },
      };
  }
}

export type FlowMachine = ReturnType<typeof buildFlowMachine>;

export function buildFlowMachine(flow: Flow, deps: FlowDeps) {
  const stateName = (i: number): string => (i < flow.jobs.length ? `job-${i}` : 'done');
  const first = stateName(0);

  const states: Record<string, StateConfig> = {
    idle: {},
  };
  flow.jobs.forEach((job, i) => {
    states[`job-${i}`] = jobState(job, i, stateName(i + 1), deps);
  });
  states.done = {
    entry: () => deps.emit('flow.done', { flow: flow.id }),
  };

  return createMachine({
    types: {} as { context: FlowContext; events: FlowMachineEvent },
    id: `flow-${flow.id}`,

    initial: 'idle',
    context: { bag: {} },
    // START доступен из любого состояния: запуск и перезапуск флоу с очисткой bag.
    on: {
      START: {
        target: `.${first}`,
        actions: [assign({ bag: () => ({}) }), () => deps.emit('flow.started', { flow: flow.id })],
      },
    },
    states,
  });
}
