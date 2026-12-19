import { useSyncExternalStore } from 'react';

// Центральная шина событий автоматизации. Действия пользователя в рабочей
// области эмитят типизированные события; флоу (следующий срез) подписываются
// на свои trigger-типы. Лог — ring-buffer последних событий для панели
// диагностики. Модуль-синглтон: одна шина на процесс приложения.

export interface AppEvent {
  id: string;
  type: string;
  payload?: unknown;
  ts: number;
}

type Listener = (e: AppEvent) => void;

const MAX_LOG = 200;

class EventBus {
  private listeners = new Set<Listener>();
  private logListeners = new Set<() => void>();
  private log: AppEvent[] = [];
  private seq = 0;

  emit(type: string, payload?: unknown): AppEvent {
    const event: AppEvent = {
      id: `${Date.now().toString(36)}-${this.seq++}`,
      type,
      payload,
      ts: Date.now(),
    };
    // Новые — в голову; храним не больше MAX_LOG. Новый массив на каждый
    // emit → снапшот для useSyncExternalStore меняет ссылку.
    this.log = [event, ...this.log].slice(0, MAX_LOG);
    for (const l of this.listeners) l(event);
    for (const l of this.logListeners) l();
    return event;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  // Подписка на конкретный тип события (по нему матчатся trigger'ы флоу).
  subscribeTo(type: string, handler: Listener): () => void {
    return this.subscribe((e) => {
      if (e.type === type) handler(e);
    });
  }

  getLog(): AppEvent[] {
    return this.log;
  }

  subscribeLog(listener: () => void): () => void {
    this.logListeners.add(listener);
    return () => {
      this.logListeners.delete(listener);
    };
  }

  clearLog(): void {
    this.log = [];
    for (const l of this.logListeners) l();
  }
}

export const bus = new EventBus();

// Лог событий как React-стор: перерисовывается при каждом emit/clear.
export function useEventLog(): AppEvent[] {
  return useSyncExternalStore(
    (cb) => bus.subscribeLog(cb),
    () => bus.getLog()
  );
}
