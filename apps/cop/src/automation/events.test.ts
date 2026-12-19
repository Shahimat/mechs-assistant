import { bus, type AppEvent } from '@/automation/events';

describe('EventBus', () => {
  beforeEach(() => {
    bus.clearLog();
  });

  it('emit возвращает событие с id/type/payload/ts', () => {
    const e = bus.emit('x.y', { a: 1 });
    expect(e.type).toBe('x.y');
    expect(e.payload).toEqual({ a: 1 });
    expect(typeof e.id).toBe('string');
    expect(typeof e.ts).toBe('number');
  });

  it('subscribe получает все события, unsubscribe останавливает', () => {
    const seen: AppEvent[] = [];
    const off = bus.subscribe((e) => seen.push(e));
    bus.emit('a');
    bus.emit('b');
    off();
    bus.emit('c');
    expect(seen.map((e) => e.type)).toEqual(['a', 'b']);
  });

  it('subscribeTo фильтрует по типу', () => {
    const seen: string[] = [];
    const off = bus.subscribeTo('target', (e) => seen.push(e.type));
    bus.emit('other');
    bus.emit('target', { n: 1 });
    bus.emit('target', { n: 2 });
    off();
    expect(seen).toEqual(['target', 'target']);
  });

  it('лог хранит события новыми в голове', () => {
    bus.emit('first');
    bus.emit('second');
    const log = bus.getLog();
    expect(log[0].type).toBe('second');
    expect(log[1].type).toBe('first');
  });

  it('лог ограничен 200 событиями (ring-buffer)', () => {
    for (let i = 0; i < 250; i++) bus.emit(`e${i}`);
    const log = bus.getLog();
    expect(log.length).toBe(200);
    expect(log[0].type).toBe('e249');
    expect(log[log.length - 1].type).toBe('e50');
  });

  it('clearLog очищает лог и уведомляет подписчиков лога', () => {
    let notified = 0;
    const off = bus.subscribeLog(() => {
      notified++;
    });
    bus.emit('a');
    bus.clearLog();
    off();
    expect(bus.getLog()).toEqual([]);
    // одно уведомление на emit + одно на clearLog
    expect(notified).toBe(2);
  });
});
