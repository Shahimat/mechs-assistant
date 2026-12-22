import { useEffect, useMemo, useRef, useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { resolveIconUrl } from '@/utils/icons';
import { createStore, type KeyValueStore } from '@/utils/store';
import { searchInventory, type InventoryItem } from './searchIndex';
import './raidCalculator.css';

const STORE_FILE = 'settings.json';
const ROSTER_KEY = 'raidRoster';

const COLS = 3;
const ROWS = 5;
const PAGE = COLS * ROWS;

type Phase = 'roster' | 'baseline' | 'inventory' | 'sale' | 'result' | 'trade';

// Занятая ячейка склада: глобальная позиция (страница×15 + индекс) + предмет.
interface Entry {
  pos: number;
  item: InventoryItem;
  qty: number;
}

interface CurrencyState {
  active: boolean;
  value: string;
}

function posToCoord(pos: number) {
  const page = Math.floor(pos / PAGE);
  const idx = pos % PAGE;
  return { page, idx, row: Math.floor(idx / COLS), col: idx % COLS };
}

function parseQty(raw: string): number {
  const n = parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function RaidCalculatorView() {
  const [store, setStore] = useState<KeyValueStore | null>(null);
  const [roster, setRoster] = useState<string[]>([]);
  const [newNick, setNewNick] = useState('');

  const [phase, setPhase] = useState<Phase>('roster');
  const [participants, setParticipants] = useState<string[]>([]);
  const [starter, setStarter] = useState<string | null>(null);

  const [bonsBase, setBonsBase] = useState<CurrencyState>({ active: true, value: '' });
  const [reglsBase, setReglsBase] = useState<CurrencyState>({ active: true, value: '' });
  const [bonsSale, setBonsSale] = useState('');
  const [reglsSale, setReglsSale] = useState('');

  const [entries, setEntries] = useState<Entry[]>([]);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    (async () => {
      const s = createStore(STORE_FILE);
      setStore(s);
      setRoster((await s.get<string[]>(ROSTER_KEY)) ?? []);
    })();
  }, []);

  async function persistRoster(next: string[]) {
    setRoster(next);
    if (store) {
      await store.set(ROSTER_KEY, next);
      await store.save();
    }
  }

  function addNick() {
    const nick = newNick.trim();
    if (!nick || roster.includes(nick)) return;
    void persistRoster([...roster, nick]);
    setNewNick('');
  }

  // Запускающий всегда указывает на кого-то из отмеченных: если его сняли —
  // переезжает на первого оставшегося (или null, когда никого нет).
  function syncStarter(next: string[]) {
    setStarter((cur) => (cur && next.includes(cur) ? cur : (next[0] ?? null)));
  }

  function removeNick(nick: string) {
    void persistRoster(roster.filter((n) => n !== nick));
    const next = participants.filter((n) => n !== nick);
    setParticipants(next);
    syncStarter(next);
  }

  function toggleParticipant(nick: string) {
    const next = participants.includes(nick)
      ? participants.filter((n) => n !== nick)
      : [...participants, nick];
    setParticipants(next);
    syncStarter(next);
  }

  const N = participants.length;

  function startRaid() {
    if (N < 2 || !starter) return;
    setEntries([]);
    setCursor(0);
    setBonsSale('');
    setReglsSale('');
    setPhase('baseline');
  }

  function resetAll() {
    setPhase('roster');
    setParticipants([]);
    setStarter(null);
    setBonsBase({ active: true, value: '' });
    setReglsBase({ active: true, value: '' });
    setBonsSale('');
    setReglsSale('');
    setEntries([]);
    setCursor(0);
  }

  // ── Матан дележки ────────────────────────────────────────────────────────
  const division = useMemo(() => {
    const perEach = entries.map((e) => ({
      entry: e,
      each: Math.floor(e.qty / N),
      remainder: e.qty - Math.floor(e.qty / N) * N,
    }));
    const share = perEach.filter((p) => p.each > 0);
    const leftover = perEach.filter((p) => p.remainder > 0);

    function currencySplit(base: CurrencyState, saleRaw: string) {
      if (!base.active) return null;
      const delta = parseQty(saleRaw || '0') - parseQty(base.value || '0');
      if (delta <= 0) return { delta, per: 0, starterExtra: 0 };
      const per = Math.floor(delta / N);
      return { delta, per, starterExtra: delta - per * N };
    }

    return {
      share,
      leftover,
      bons: currencySplit(bonsBase, bonsSale),
      regls: currencySplit(reglsBase, reglsSale),
    };
  }, [entries, N, bonsBase, reglsBase, bonsSale, reglsSale]);

  // ── Рендер по фазам ──────────────────────────────────────────────────────
  return (
    <div className="raid">
      <header className="raid__head">
        <h2>Калькулятор рейда</h2>
        {phase !== 'roster' && (
          <button type="button" className="raid__reset" onClick={resetAll}>
            Начать заново
          </button>
        )}
      </header>

      {phase === 'roster' && (
        <RosterPhase
          roster={roster}
          newNick={newNick}
          participants={participants}
          starter={starter}
          onNewNick={setNewNick}
          onAddNick={addNick}
          onRemoveNick={removeNick}
          onToggle={toggleParticipant}
          onSetStarter={setStarter}
          onStart={startRaid}
        />
      )}

      {phase === 'baseline' && (
        <BaselinePhase
          bons={bonsBase}
          regls={reglsBase}
          onBons={setBonsBase}
          onRegls={setReglsBase}
          onBack={() => setPhase('roster')}
          onNext={() => setPhase('inventory')}
        />
      )}

      {phase === 'inventory' && (
        <InventoryPhase
          entries={entries}
          cursor={cursor}
          onCommit={(item, qty) => {
            setEntries((prev) => [
              ...prev.filter((e) => e.pos !== cursor),
              { pos: cursor, item, qty },
            ]);
            setCursor((c) => c + 1);
          }}
          onSkip={() => setCursor((c) => c + 1)}
          onFinish={() => setPhase(bonsBase.active || reglsBase.active ? 'sale' : 'result')}
        />
      )}

      {phase === 'sale' && (
        <SalePhase
          bonsActive={bonsBase.active}
          reglsActive={reglsBase.active}
          bonsSale={bonsSale}
          reglsSale={reglsSale}
          onBonsSale={setBonsSale}
          onReglsSale={setReglsSale}
          onBack={() => setPhase('inventory')}
          onNext={() => setPhase('result')}
        />
      )}

      {phase === 'result' && (
        <ResultPhase
          participants={participants}
          starter={starter!}
          division={division}
          onTrade={() => setPhase('trade')}
        />
      )}

      {phase === 'trade' && (
        <TradePhase
          participants={participants}
          starter={starter!}
          share={division.share}
          onBack={() => setPhase('result')}
        />
      )}
    </div>
  );
}

// ── Ростер и старт ──────────────────────────────────────────────────────────
function RosterPhase(props: {
  roster: string[];
  newNick: string;
  participants: string[];
  starter: string | null;
  onNewNick: (v: string) => void;
  onAddNick: () => void;
  onRemoveNick: (n: string) => void;
  onToggle: (n: string) => void;
  onSetStarter: (n: string) => void;
  onStart: () => void;
}) {
  const canStart = props.participants.length >= 2 && !!props.starter;
  return (
    <section className="raid__section">
      <p className="raid__muted">
        Отметь участников рейда (минимум 2) и укажи, кто запускает дележку — в его пользу
        округляются боны/реглы.
      </p>

      <div className="raid__roster">
        {props.roster.map((nick) => {
          const picked = props.participants.includes(nick);
          return (
            <div key={nick} className={`raid__roster-row${picked ? ' is-picked' : ''}`}>
              <label className="raid__roster-pick">
                <input type="checkbox" checked={picked} onChange={() => props.onToggle(nick)} />
                <span>{nick}</span>
              </label>
              {picked && (
                <button
                  type="button"
                  className={`raid__starter-btn${props.starter === nick ? ' is-active' : ''}`}
                  onClick={() => props.onSetStarter(nick)}
                >
                  {props.starter === nick ? 'запускает' : 'сделать запускающим'}
                </button>
              )}
              <button
                type="button"
                className="raid__icon-btn"
                title="Убрать из ростера"
                onClick={() => props.onRemoveNick(nick)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
        {props.roster.length === 0 && <p className="raid__muted">Ростер пуст — добавь ники.</p>}
      </div>

      <div className="raid__row">
        <input
          type="text"
          placeholder="Ник участника"
          value={props.newNick}
          onChange={(e) => props.onNewNick(e.currentTarget.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') props.onAddNick();
          }}
        />
        <button type="button" onClick={props.onAddNick}>
          Добавить
        </button>
      </div>

      <button type="button" className="raid__primary" disabled={!canStart} onClick={props.onStart}>
        Старт рейда ({props.participants.length})
      </button>
      {!canStart && (
        <p className="raid__muted">
          {props.participants.length < 2
            ? 'Отметь минимум 2 участников.'
            : 'Выбери, кто запускает дележку («сделать запускающим»).'}
        </p>
      )}
    </section>
  );
}

// ── Базлайн валют ───────────────────────────────────────────────────────────
function CurrencyField(props: {
  label: string;
  state: CurrencyState;
  onChange: (s: CurrencyState) => void;
}) {
  return (
    <div className={`raid__currency${props.state.active ? '' : ' is-skipped'}`}>
      <label className="raid__currency-toggle">
        <input
          type="checkbox"
          checked={props.state.active}
          onChange={(e) => props.onChange({ ...props.state, active: e.currentTarget.checked })}
        />
        <span>{props.label}</span>
      </label>
      <input
        type="number"
        min={0}
        placeholder="текущее значение"
        disabled={!props.state.active}
        value={props.state.value}
        onChange={(e) => props.onChange({ ...props.state, value: e.currentTarget.value })}
      />
    </div>
  );
}

function BaselinePhase(props: {
  bons: CurrencyState;
  regls: CurrencyState;
  onBons: (s: CurrencyState) => void;
  onRegls: (s: CurrencyState) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <section className="raid__section">
      <p className="raid__muted">
        Снимок ТЕКУЩИХ валют до продажи лута. Сними галку, если валюту не делим.
      </p>
      <CurrencyField label="Боны" state={props.bons} onChange={props.onBons} />
      <CurrencyField label="Реглы" state={props.regls} onChange={props.onRegls} />
      <div className="raid__nav">
        <button type="button" onClick={props.onBack}>
          Назад
        </button>
        <button type="button" className="raid__primary" onClick={props.onNext}>
          К вводу склада
        </button>
      </div>
    </section>
  );
}

// ── Ручной ввод склада (keyboard-first) ─────────────────────────────────────
function InventoryPhase(props: {
  entries: Entry[];
  cursor: number;
  onCommit: (item: InventoryItem, qty: number) => void;
  onSkip: () => void;
  onFinish: () => void;
}) {
  const { page, idx } = posToCoord(props.cursor);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [pending, setPending] = useState<InventoryItem | null>(null);
  const [qty, setQty] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const qtyRef = useRef<HTMLInputElement>(null);

  const suggestions = useMemo(() => (pending ? [] : searchInventory(query, 8)), [query, pending]);

  function changeQuery(v: string) {
    setQuery(v);
    setHighlight(0);
  }

  // После хода (запись/скип) ячейка уже сдвинута в родителе — чистим ввод
  // и возвращаем фокус на поиск.
  function afterAdvance() {
    setQuery('');
    setPending(null);
    setQty('');
    requestAnimationFrame(() => searchRef.current?.focus());
  }

  function pick(item: InventoryItem) {
    setPending(item);
    setQty('1');
    requestAnimationFrame(() => qtyRef.current?.select());
  }

  function commit() {
    if (!pending) return;
    const n = parseQty(qty);
    if (n <= 0) return;
    props.onCommit(pending, n);
    afterAdvance();
  }

  function skip() {
    props.onSkip();
    afterAdvance();
  }

  function onSearchKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = suggestions[highlight];
      if (item) pick(item);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      skip();
    }
  }

  function onQtyKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      commit();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setPending(null);
      searchRef.current?.focus();
    }
  }

  const pageEntries = props.entries.filter((en) => Math.floor(en.pos / PAGE) === page);

  return (
    <section className="raid__section raid__inventory">
      <p className="raid__muted">
        Страница {page + 1}, ячейка {idx + 1}/{PAGE}. Обход слева→направо, сверху→вниз. Esc — скип
        ячейки (пусто / не делим).
      </p>

      <div className="raid__grid">
        {Array.from({ length: PAGE }, (_, i) => {
          const en = pageEntries.find((e) => e.pos % PAGE === i);
          const isCurrent = i === idx;
          return (
            <div
              key={i}
              className={`raid__cell${isCurrent ? ' is-current' : ''}${en ? ' is-filled' : ''}`}
            >
              {en ? (
                <>
                  {en.item.iconPath && (
                    <img
                      className="raid__cell-icon"
                      src={resolveIconUrl(en.item.iconPath)}
                      alt=""
                    />
                  )}
                  {en.qty > 1 && <span className="raid__cell-qty">{en.qty}</span>}
                </>
              ) : (
                <span className="raid__cell-empty" />
              )}
            </div>
          );
        })}
      </div>

      <div className="raid__entry">
        {!pending ? (
          <div className="raid__search">
            <input
              ref={searchRef}
              type="text"
              placeholder="Поиск предмета…"
              autoFocus
              value={query}
              onChange={(e) => changeQuery(e.currentTarget.value)}
              onKeyDown={onSearchKey}
            />
            {suggestions.length > 0 && (
              <ul className="raid__suggestions">
                {suggestions.map((item, i) => (
                  <li
                    key={`${item.catalog}:${item.key}`}
                    className={i === highlight ? 'is-active' : ''}
                    onMouseEnter={() => setHighlight(i)}
                    onClick={() => pick(item)}
                  >
                    {item.iconPath && <img src={resolveIconUrl(item.iconPath)} alt="" />}
                    <span className="raid__sug-name">{item.name}</span>
                    <span className="raid__sug-cat">{item.catalog}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="raid__qty">
            <span className="raid__qty-item">
              {pending.iconPath && <img src={resolveIconUrl(pending.iconPath)} alt="" />}
              {pending.name}
            </span>
            <input
              ref={qtyRef}
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(e.currentTarget.value)}
              onKeyDown={onQtyKey}
            />
            <button type="button" className="raid__primary" onClick={commit}>
              ОК (Enter)
            </button>
            <button
              type="button"
              className="raid__icon-btn"
              title="Отмена"
              onClick={() => {
                setPending(null);
                searchRef.current?.focus();
              }}
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="raid__nav">
          <button type="button" onClick={skip}>
            Скип ячейки (Esc)
          </button>
          <button type="button" className="raid__primary" onClick={props.onFinish}>
            Завершить ввод →
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Второй снимок валют (после продажи) ─────────────────────────────────────
function SalePhase(props: {
  bonsActive: boolean;
  reglsActive: boolean;
  bonsSale: string;
  reglsSale: string;
  onBonsSale: (v: string) => void;
  onReglsSale: (v: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <section className="raid__section">
      <p className="raid__muted">Снимок валют ПОСЛЕ продажи лута. Дельта = после − до.</p>
      {props.bonsActive && (
        <div className="raid__currency">
          <span>Боны после</span>
          <input
            type="number"
            min={0}
            value={props.bonsSale}
            onChange={(e) => props.onBonsSale(e.currentTarget.value)}
          />
        </div>
      )}
      {props.reglsActive && (
        <div className="raid__currency">
          <span>Реглы после</span>
          <input
            type="number"
            min={0}
            value={props.reglsSale}
            onChange={(e) => props.onReglsSale(e.currentTarget.value)}
          />
        </div>
      )}
      <div className="raid__nav">
        <button type="button" onClick={props.onBack}>
          Назад
        </button>
        <button type="button" className="raid__primary" onClick={props.onNext}>
          Посчитать
        </button>
      </div>
    </section>
  );
}

// ── Результат дележки ───────────────────────────────────────────────────────
interface ShareRow {
  entry: Entry;
  each: number;
  remainder: number;
}

interface CurrencyResult {
  delta: number;
  per: number;
  starterExtra: number;
}

function ResultPhase(props: {
  participants: string[];
  starter: string;
  division: {
    share: ShareRow[];
    leftover: ShareRow[];
    bons: CurrencyResult | null;
    regls: CurrencyResult | null;
  };
  onTrade: () => void;
}) {
  const { share, leftover, bons, regls } = props.division;
  const hasCurrency = bons || regls;

  return (
    <section className="raid__section">
      {hasCurrency && (
        <div className="raid__block">
          <h3>Валюты — кому перевести</h3>
          <table className="raid__table">
            <thead>
              <tr>
                <th>Участник</th>
                {bons && <th>Боны</th>}
                {regls && <th>Реглы</th>}
              </tr>
            </thead>
            <tbody>
              {props.participants.map((nick) => {
                const isStarter = nick === props.starter;
                const bonAmt = bons ? bons.per + (isStarter ? bons.starterExtra : 0) : 0;
                const reglAmt = regls ? regls.per + (isStarter ? regls.starterExtra : 0) : 0;
                return (
                  <tr key={nick} className={isStarter ? 'is-starter' : ''}>
                    <td>
                      {nick}
                      {isStarter && <span className="raid__tag">запускающий, остаётся себе</span>}
                    </td>
                    {bons && <td>{bonAmt}</td>}
                    {regls && <td>{reglAmt}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="raid__block">
        <h3>Лут — каждому по</h3>
        {share.length > 0 ? (
          <ul className="raid__loot-list">
            {share.map((s) => (
              <li key={s.entry.pos}>
                {s.entry.item.iconPath && (
                  <img src={resolveIconUrl(s.entry.item.iconPath)} alt="" />
                )}
                <span className="raid__loot-name">{s.entry.item.name}</span>
                <span className="raid__loot-qty">×{s.each}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="raid__muted">Делимого лута нет (всё ушло в остаток).</p>
        )}
      </div>

      {leftover.length > 0 && (
        <div className="raid__block">
          <h3>Остаток → клановый склад</h3>
          <ul className="raid__loot-list">
            {leftover.map((s) => (
              <li key={s.entry.pos}>
                {s.entry.item.iconPath && (
                  <img src={resolveIconUrl(s.entry.item.iconPath)} alt="" />
                )}
                <span className="raid__loot-name">{s.entry.item.name}</span>
                <span className="raid__loot-qty">×{s.remainder}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {share.length > 0 && (
        <div className="raid__nav">
          <button type="button" className="raid__primary" onClick={props.onTrade}>
            Помощник торговли →
          </button>
        </div>
      )}
    </section>
  );
}

// ── Помощник торговли ───────────────────────────────────────────────────────
function TradePhase(props: {
  participants: string[];
  starter: string;
  share: ShareRow[];
  onBack: () => void;
}) {
  // Получатели — все, кроме запускающего (он держит лут и раздаёт).
  const recipients = props.participants.filter((n) => n !== props.starter);
  const [recipientIdx, setRecipientIdx] = useState(0);
  const recipient = recipients[recipientIdx];

  // Страницы, на которых есть делимый лут.
  const pages = useMemo(() => {
    const set = new Set(props.share.map((s) => Math.floor(s.entry.pos / PAGE)));
    return [...set].sort((a, b) => a - b);
  }, [props.share]);
  const [pageIdx, setPageIdx] = useState(0);
  const page = pages[pageIdx] ?? 0;

  if (recipients.length === 0) {
    return (
      <section className="raid__section">
        <p className="raid__muted">Получателей нет — все ячейки уже у запускающего.</p>
        <button type="button" onClick={props.onBack}>
          Назад
        </button>
      </section>
    );
  }

  const pageShare = props.share.filter((s) => Math.floor(s.entry.pos / PAGE) === page);

  return (
    <section className="raid__section">
      <div className="raid__trade-head">
        <button
          type="button"
          disabled={recipientIdx === 0}
          onClick={() => setRecipientIdx((i) => i - 1)}
        >
          ←
        </button>
        <span className="raid__trade-nick">
          {recipient}{' '}
          <span className="raid__muted">
            ({recipientIdx + 1}/{recipients.length})
          </span>
        </span>
        <button
          type="button"
          disabled={recipientIdx === recipients.length - 1}
          onClick={() => setRecipientIdx((i) => i + 1)}
        >
          →
        </button>
      </div>
      <p className="raid__muted">
        Перенеси подсвеченные ячейки в окно торговли с {recipient} — по количеству на плашке.
        Затемнённое не трогай.
      </p>

      <div className="raid__grid raid__grid--trade">
        {Array.from({ length: PAGE }, (_, i) => {
          const s = pageShare.find((e) => e.entry.pos % PAGE === i);
          return (
            <div key={i} className={`raid__cell${s ? ' is-highlight' : ' is-dim'}`}>
              {s ? (
                <>
                  {s.entry.item.iconPath && (
                    <img
                      className="raid__cell-icon"
                      src={resolveIconUrl(s.entry.item.iconPath)}
                      alt=""
                    />
                  )}
                  <span className="raid__cell-qty">{s.each}</span>
                </>
              ) : (
                <span className="raid__cell-empty" />
              )}
            </div>
          );
        })}
      </div>

      {pages.length > 1 && (
        <div className="raid__pager">
          <button type="button" disabled={pageIdx === 0} onClick={() => setPageIdx((i) => i - 1)}>
            ← стр.
          </button>
          <span className="raid__muted">
            Страница {page + 1} ({pageIdx + 1}/{pages.length})
          </span>
          <button
            type="button"
            disabled={pageIdx === pages.length - 1}
            onClick={() => setPageIdx((i) => i + 1)}
          >
            стр. →
          </button>
        </div>
      )}

      <div className="raid__nav">
        <button type="button" onClick={props.onBack}>
          Назад к результату
        </button>
      </div>
    </section>
  );
}
