import { createActor, type Actor } from 'xstate';
import { buildFlowMachine, type FlowDeps, type FlowMachine } from '@/automation/flowMachine';
import { bus as defaultBus } from '@/automation/events';
import type { AppEvent } from '@/automation/events';
import type { Flow } from '@/automation/types';

// Движок флоу автоматизации. На каждый флоу — один персистентный актор
// (idle → job-N → done), стартует сразу и ждёт триггера. Движок:
//   - подписывает trigger каждого флоу на шину (эмит триггера → START);
//   - роутит события шины в акторы: `flow.input` → FLOW.INPUT ожидающей джобе
//     waitForInput; любое НЕ-`flow.*` событие → FLOW.USER_TRIGGER (по имени
//     матчится джобой waitForUserTrigger);
//   - emit'ит через шину flow.started/flow.job/flow.waiting/flow.result/flow.done
//     (побочки живут в самой машине, движок лишь прокидывает шину как FlowDeps).

interface BusLike {
  emit: (type: string, payload?: unknown) => AppEvent;
  subscribe: (listener: (e: AppEvent) => void) => () => void;
  subscribeTo: (type: string, listener: (e: AppEvent) => void) => () => void;
}

export interface FlowEngineOptions {
  bus?: BusLike;
  dryCapture?: (sector: string) => unknown;
}

export interface FlowRun {
  flow: Flow;
  actor: Actor<FlowMachine>;
}

export interface FlowEngine {
  runs: Map<string, FlowRun>;
  run(flowId: string): void;
  dispose(): void;
}

export function createFlowEngine(flows: Flow[], options: FlowEngineOptions = {}): FlowEngine {
  const bus = options.bus ?? defaultBus;
  const deps: FlowDeps = {
    emit: (type, payload) => bus.emit(type, payload),
    dryCapture: options.dryCapture,
  };

  const subs: Array<() => void> = [];
  const runs = new Map<string, FlowRun>();

  for (const flow of flows) {
    const actor = createActor(buildFlowMachine(flow, deps));
    actor.start();
    runs.set(flow.id, { flow, actor });
    subs.push(bus.subscribeTo(flow.trigger, () => actor.send({ type: 'START' })));
  }

  subs.push(
    bus.subscribe((e) => {
      if (e.type === 'flow.input') {
        const p = e.payload as { as?: string; value?: unknown } | undefined;
        if (p && typeof p.as === 'string') {
          for (const { actor } of runs.values()) {
            actor.send({ type: 'FLOW.INPUT', as: p.as, value: p.value });
          }
        }
        return;
      }
      // Внутренние flow.*-события не будят waitForUserTrigger (иначе шумный
      // фидбек-цикл от собственных emit'ов движка).
      if (e.type.startsWith('flow.')) return;
      for (const { actor } of runs.values()) {
        actor.send({ type: 'FLOW.USER_TRIGGER', event: e.type });
      }
    })
  );

  return {
    runs,
    run(flowId) {
      runs.get(flowId)?.actor.send({ type: 'START' });
    },
    dispose() {
      for (const un of subs) un();
      for (const { actor } of runs.values()) actor.stop();
    },
  };
}
